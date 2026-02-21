import { PageTransition } from '../../components/ui/PageTransition';
import { StatCard } from '../../components/ui/StatCard';
import { GlassCard } from '../../components/ui/GlassCard';
import { useStore } from '../../store/useStore';
import { mainEvent, checkinHeatmap, sessions } from '../../data/mockData';
import { Users, UserCheck, Clock, TrendingUp, Wifi, MapPin } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { motion } from 'framer-motion';

export function Operations() {
  const attendees = useStore((s) => s.attendees);
  const checkedIn = attendees.filter((a) => a.checkedIn).length;
  const checkinRate = ((checkedIn / attendees.length) * 100).toFixed(1);

  const currentSessions = sessions.filter(
    (s) => s.track !== 'Break'
  ).slice(0, 4);

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-4">
          <StatCard
            label="Total Registered"
            value={mainEvent.totalRegistered.toLocaleString()}
            icon={<Users size={18} />}
            change="+12 today"
            changeType="up"
          />
          <StatCard
            label="Checked In"
            value={checkedIn}
            icon={<UserCheck size={18} />}
            change={`${checkinRate}% rate`}
            changeType="up"
          />
          <StatCard
            label="Active Sessions"
            value={sessions.filter((s) => s.track !== 'Break').length}
            icon={<Clock size={18} />}
            change="2 tracks running"
            changeType="neutral"
          />
          <StatCard
            label="Avg. Engagement"
            value="87%"
            icon={<TrendingUp size={18} />}
            change="+5% vs last event"
            changeType="up"
          />
        </div>

        {/* Check-in Heatmap Chart */}
        <GlassCard variant="heavy">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-deep-blue">Queue & Flow Heatmap</h3>
              <p className="text-sm text-gray-400 mt-0.5">Check-ins per 15 min vs expected arrivals</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50">
              <Wifi size={14} className="text-emerald-500" />
              <span className="text-xs font-semibold text-emerald-600">Real-time</span>
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={checkinHeatmap} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF6B6B" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#FF6B6B" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expectedGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1B2A4A" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#1B2A4A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="time"
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: '#e2e8f0' }}
                />
                <YAxis
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  label={{ value: 'People / 15 min', angle: -90, position: 'insideLeft', style: { fill: '#94a3b8', fontSize: 11 } }}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(255,255,255,0.95)',
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                    padding: '12px 16px',
                  }}
                  labelStyle={{ fontWeight: 700, color: '#1B2A4A' }}
                />
                <Legend
                  iconType="circle"
                  wrapperStyle={{ paddingTop: 16, fontSize: 12 }}
                />
                <Area
                  type="monotone"
                  dataKey="expected"
                  stroke="#1B2A4A"
                  strokeWidth={2}
                  strokeDasharray="6 4"
                  fill="url(#expectedGrad)"
                  name="Expected"
                />
                <Area
                  type="monotone"
                  dataKey="actual"
                  stroke="#FF6B6B"
                  strokeWidth={2.5}
                  fill="url(#actualGrad)"
                  name="Actual Check-ins"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Live Sessions + Quick Actions */}
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2">
            <GlassCard variant="heavy">
              <h3 className="text-lg font-bold text-deep-blue mb-4">Live Sessions</h3>
              <div className="space-y-3">
                {currentSessions.map((session, i) => (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/50 hover:bg-white/80 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="w-1 h-10 rounded-full gradient-coral flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-deep-blue truncate">
                          {session.title}
                        </p>
                        <p className="text-xs text-gray-400">
                          {session.speaker} &middot; {session.room}
                        </p>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0 ml-3">
                      <p className="text-sm font-bold text-deep-blue">
                        {session.attendeeCount}
                        <span className="text-gray-400 font-normal">/{session.maxCapacity}</span>
                      </p>
                      <div className="w-16 h-1.5 bg-gray-100 rounded-full mt-1">
                        <div
                          className="h-full gradient-coral rounded-full"
                          style={{ width: `${(session.attendeeCount / session.maxCapacity) * 100}%` }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </div>

          <GlassCard variant="heavy" className="flex flex-col">
            <h3 className="text-lg font-bold text-deep-blue mb-4">Quick Stats</h3>
            <div className="space-y-4 flex-1">
              <div className="p-3 rounded-xl bg-coral/5">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin size={14} className="text-coral" />
                  <span className="text-xs font-medium text-gray-500">Venue Capacity</span>
                </div>
                <p className="text-xl font-bold text-deep-blue">
                  {((checkedIn / 600) * 100).toFixed(0)}%
                </p>
                <div className="w-full h-2 bg-gray-100 rounded-full mt-2">
                  <div
                    className="h-full gradient-coral rounded-full transition-all duration-500"
                    style={{ width: `${(checkedIn / 600) * 100}%` }}
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-blue-50/50">
                <span className="text-xs font-medium text-gray-500">Peak Check-in</span>
                <p className="text-xl font-bold text-deep-blue mt-1">8:15 AM</p>
                <p className="text-xs text-gray-400">85 people / 15 min</p>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50/50">
                <span className="text-xs font-medium text-gray-500">Avg. Wait Time</span>
                <p className="text-xl font-bold text-deep-blue mt-1">2.4 min</p>
                <p className="text-xs text-emerald-600">Well below target</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  );
}
