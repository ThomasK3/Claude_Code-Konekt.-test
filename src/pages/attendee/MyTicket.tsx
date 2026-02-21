import { PageTransition } from '../../components/ui/PageTransition';
import { GlassCard } from '../../components/ui/GlassCard';
import { Badge } from '../../components/ui/Badge';
import { useStore } from '../../store/useStore';
import { mainEvent, sessions } from '../../data/mockData';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock, ChevronRight, CheckCircle, Sparkles } from 'lucide-react';

export function MyTicket() {
  const currentUser = useStore((s) => s.currentUser);

  const nextSession = sessions.find(
    (s) => s.track !== 'Break' && s.startTime >= '13:00'
  );

  return (
    <PageTransition>
      <div className="space-y-4 pt-2">
        {/* Digital Ticket */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="relative overflow-hidden rounded-3xl shadow-float"
        >
          {/* Ticket Background */}
          <div className="gradient-coral p-6 pb-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-white/70 text-xs font-medium tracking-wider uppercase">
                  {mainEvent.organizer}
                </p>
                <h2 className="text-2xl font-bold text-white mt-1">{mainEvent.name}</h2>
                <p className="text-white/80 text-sm mt-1">{mainEvent.tagline}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <Sparkles size={20} className="text-white" />
              </div>
            </div>

            <div className="flex items-center gap-4 text-white/80 text-xs">
              <div className="flex items-center gap-1.5">
                <Calendar size={13} />
                <span>March 15, 2026</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin size={13} />
                <span>{mainEvent.venue}</span>
              </div>
            </div>
          </div>

          {/* Ticket Tear Line */}
          <div className="relative">
            <div className="absolute -top-3 left-0 right-0 flex items-center justify-between px-0">
              <div className="w-6 h-6 rounded-full bg-surface-warm -ml-3" />
              <div className="flex-1 border-b-2 border-dashed border-white/30 mx-1" />
              <div className="w-6 h-6 rounded-full bg-surface-warm -mr-3" />
            </div>
          </div>

          {/* Ticket Bottom */}
          <div className="bg-white p-6 pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 font-medium">ATTENDEE</p>
                <p className="text-lg font-bold text-deep-blue">{currentUser.name}</p>
                <p className="text-xs text-gray-500">{currentUser.company} &middot; {currentUser.title}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="coral">{currentUser.tier.toUpperCase()}</Badge>
                  <Badge variant="green">
                    <CheckCircle size={10} className="mr-1" />
                    Checked In
                  </Badge>
                </div>
              </div>
              <div className="p-2 bg-white rounded-xl shadow-glass">
                <QRCodeSVG
                  value={`konekt://ticket/${currentUser.ticketId}`}
                  size={80}
                  level="M"
                  fgColor="#1B2A4A"
                  bgColor="transparent"
                />
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-400 font-mono">{currentUser.ticketId}</span>
              <span className="text-xs text-gray-400">Seat: Open</span>
            </div>
          </div>
        </motion.div>

        {/* Event Status */}
        <GlassCard variant="heavy" padding="p-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Event Status</p>
          <div className="flex items-center gap-2">
            {['Registered', 'Checked In', 'Attending', 'Complete'].map((step, i) => {
              const isActive = i <= 1;
              const isCurrent = i === 1;
              return (
                <div key={step} className="flex items-center gap-2 flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <motion.div
                      animate={isCurrent ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                        isActive
                          ? 'gradient-coral text-white shadow-coral-glow'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {isActive ? <CheckCircle size={14} /> : i + 1}
                    </motion.div>
                    <span className={`text-[10px] mt-1 font-medium ${isActive ? 'text-coral' : 'text-gray-400'}`}>
                      {step}
                    </span>
                  </div>
                  {i < 3 && (
                    <div className={`h-0.5 w-full ${isActive && i < 1 ? 'bg-coral' : 'bg-gray-200'} rounded-full`} />
                  )}
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* Next Up */}
        {nextSession && (
          <motion.div
            whileTap={{ scale: 0.98 }}
            className="cursor-pointer"
          >
            <GlassCard variant="heavy" hover padding="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl gradient-coral flex items-center justify-center flex-shrink-0">
                    <Clock size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-coral font-semibold">NEXT UP</p>
                    <p className="text-sm font-bold text-deep-blue mt-0.5">
                      {nextSession.title}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {nextSession.startTime} &middot; {nextSession.room} &middot; {nextSession.speaker}
                    </p>
                  </div>
                </div>
                <ChevronRight size={18} className="text-gray-300" />
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'XP Earned', value: currentUser.xp, icon: '⚡' },
            { label: 'Connections', value: currentUser.connectionsCount, icon: '🤝' },
            { label: 'Sessions', value: '4/12', icon: '📅' },
          ].map((stat) => (
            <GlassCard key={stat.label} variant="heavy" padding="p-3">
              <div className="text-center">
                <span className="text-lg">{stat.icon}</span>
                <p className="text-lg font-bold text-deep-blue mt-1">{stat.value}</p>
                <p className="text-[10px] text-gray-400 font-medium">{stat.label}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
