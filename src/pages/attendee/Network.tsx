import { useState, useMemo } from 'react';
import { PageTransition } from '../../components/ui/PageTransition';
import { GlassCard } from '../../components/ui/GlassCard';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { useStore } from '../../store/useStore';
import { getTopNetworkers } from '../../data/mockData';
import {
  UserPlus,
  Trophy,
  Medal,
  Search,
  Sparkles,
  CheckCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Network() {
  const [tab, setTab] = useState<'discover' | 'leaderboard'>('discover');
  const [search, setSearch] = useState('');
  const attendees = useStore((s) => s.attendees);
  const connectWith = useStore((s) => s.connectWith);
  const isConnected = useStore((s) => s.isConnected);
  const currentUser = useStore((s) => s.currentUser);

  const discoverList = useMemo(() => {
    return attendees
      .filter((a) => {
        if (a.id === currentUser.id) return false;
        const matchSearch =
          !search ||
          a.name.toLowerCase().includes(search.toLowerCase()) ||
          a.company.toLowerCase().includes(search.toLowerCase());
        return matchSearch;
      })
      .slice(0, 30);
  }, [attendees, search, currentUser.id]);

  const topNetworkers = useMemo(() => getTopNetworkers(), []);

  const tierColors = {
    vip: 'coral',
    general: 'blue',
    speaker: 'purple',
    sponsor: 'gold',
    student: 'green',
  } as const;

  const medalColors = ['text-yellow-500', 'text-gray-400', 'text-amber-600'];
  const medalIcons = [Trophy, Medal, Medal];

  return (
    <PageTransition>
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-deep-blue">Networking</h2>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-coral/10">
            <Sparkles size={14} className="text-coral" />
            <span className="text-xs font-bold text-coral">{currentUser.xp} XP</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {(['discover', 'leaderboard'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                tab === t
                  ? 'gradient-coral text-white shadow-coral-glow'
                  : 'bg-white/60 text-gray-400 hover:text-deep-blue'
              }`}
            >
              {t === 'discover' ? '🎯 Discover' : '🏆 Leaderboard'}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === 'discover' ? (
            <motion.div
              key="discover"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-3"
            >
              {/* Search */}
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search attendees..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-heavy text-sm text-deep-blue placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-coral/20"
                />
              </div>

              {/* Attendee Cards */}
              {discoverList.map((attendee, i) => {
                const connected = isConnected(attendee.id);
                return (
                  <motion.div
                    key={attendee.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <GlassCard variant="heavy" padding="p-4" hover>
                      <div className="flex items-center gap-3">
                        <Avatar src={attendee.avatar} alt={attendee.name} size="lg" ring={connected} ringColor="ring-emerald-400" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-bold text-deep-blue truncate">{attendee.name}</p>
                            <Badge variant={tierColors[attendee.tier]} size="sm">{attendee.tier}</Badge>
                          </div>
                          <p className="text-xs text-gray-500 truncate">{attendee.title}</p>
                          <p className="text-xs text-gray-400 truncate">{attendee.company}</p>
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {attendee.interests.slice(0, 3).map((interest) => (
                              <span
                                key={interest}
                                className="text-[10px] px-2 py-0.5 rounded-full bg-coral/5 text-coral font-medium"
                              >
                                {interest}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex-shrink-0">
                          {connected ? (
                            <div className="flex items-center gap-1 px-3 py-2 rounded-xl bg-emerald-50 text-emerald-600">
                              <CheckCircle size={14} />
                              <span className="text-xs font-semibold">Connected</span>
                            </div>
                          ) : (
                            <Button
                              variant="primary"
                              size="sm"
                              icon={<UserPlus size={14} />}
                              onClick={() => connectWith(attendee.id)}
                            >
                              Connect
                            </Button>
                          )}
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-3"
            >
              {/* Top 3 Podium */}
              <GlassCard variant="heavy" padding="p-5">
                <div className="flex items-end justify-center gap-4 mb-4">
                  {[topNetworkers[1], topNetworkers[0], topNetworkers[2]].map((user, i) => {
                    const order = [1, 0, 2][i];
                    const heights = ['h-20', 'h-28', 'h-16'];
                    const MedalIcon = medalIcons[order] || Medal;
                    return (
                      <motion.div
                        key={user.id}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 + order * 0.1 }}
                        className="flex flex-col items-center"
                      >
                        <div className="relative mb-2">
                          <Avatar src={user.avatar} alt={user.name} size="lg" ring ringColor={order === 0 ? 'ring-yellow-400' : order === 1 ? 'ring-gray-400' : 'ring-amber-600'} />
                          <div className={`absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white shadow-sm flex items-center justify-center`}>
                            <MedalIcon size={12} className={medalColors[order]} />
                          </div>
                        </div>
                        <p className="text-xs font-bold text-deep-blue text-center truncate max-w-[80px]">{user.name.split(' ')[0]}</p>
                        <p className="text-[10px] text-gray-400">{user.connectionsCount} conn.</p>
                        <div className={`${heights[i]} w-16 rounded-t-xl gradient-coral mt-2 flex items-start justify-center pt-2`}>
                          <span className="text-white text-lg font-bold">#{order + 1}</span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </GlassCard>

              {/* Remaining Leaderboard */}
              {topNetworkers.slice(3, 10).map((user, i) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                >
                  <GlassCard variant="heavy" padding="p-3">
                    <div className="flex items-center gap-3">
                      <span className="w-6 text-center text-sm font-bold text-gray-400">
                        {i + 4}
                      </span>
                      <Avatar src={user.avatar} alt={user.name} size="md" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-deep-blue truncate">{user.name}</p>
                        <p className="text-xs text-gray-400">{user.company}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-coral">{user.connectionsCount}</p>
                        <p className="text-[10px] text-gray-400">connections</p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
