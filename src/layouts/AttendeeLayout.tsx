import { NavLink, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Ticket,
  CalendarDays,
  Users,
  Compass,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { Avatar } from '../components/ui/Avatar';

const navItems = [
  { to: '/app', icon: Ticket, label: 'Ticket', end: true },
  { to: '/app/program', icon: CalendarDays, label: 'Program' },
  { to: '/app/network', icon: Users, label: 'Network' },
  { to: '/app/explore', icon: Compass, label: 'Explore' },
];

export function AttendeeLayout() {
  const currentUser = useStore((s) => s.currentUser);
  const setRole = useStore((s) => s.setRole);

  const xpLevel = Math.floor(currentUser.xp / 100) + 1;
  const xpProgress = (currentUser.xp % 100) / 100;

  return (
    <div className="min-h-screen bg-surface-warm max-w-md mx-auto relative">
      {/* Top Header */}
      <motion.header
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-30 px-4 pt-3 pb-2"
      >
        <div className="glass-heavy rounded-2xl shadow-glass px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar src={currentUser.avatar} alt={currentUser.name} size="md" ring />
            <div>
              <p className="text-sm font-bold text-deep-blue">{currentUser.name}</p>
              <div className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-coral" />
                <span className="text-xs font-semibold text-coral">Level {xpLevel}</span>
                <span className="text-[10px] text-gray-400">{currentUser.xp} XP</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* XP Progress Ring */}
            <div className="relative w-9 h-9">
              <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
                <circle
                  cx="18" cy="18" r="15.5"
                  fill="none" stroke="#f0f0f0" strokeWidth="3"
                />
                <circle
                  cx="18" cy="18" r="15.5"
                  fill="none" stroke="url(#xpGrad)" strokeWidth="3"
                  strokeDasharray={`${xpProgress * 97.5} 97.5`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="xpGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FF6B6B" />
                    <stop offset="100%" stopColor="#FF9F43" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-deep-blue">
                {xpLevel}
              </span>
            </div>
            <button
              onClick={() => setRole('organizer')}
              className="p-2 rounded-xl hover:bg-black/5 text-gray-400 hover:text-coral transition-colors"
              title="Switch to Organizer"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Page Content */}
      <main className="px-4 pb-24">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <motion.nav
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed bottom-0 left-0 right-0 z-40 max-w-md mx-auto"
      >
        <div className="mx-3 mb-3 glass-heavy rounded-2xl shadow-float px-2 py-1 pb-safe">
          <div className="flex items-center justify-around">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/app'}
                className={({ isActive }) =>
                  `flex flex-col items-center py-2 px-3 rounded-xl transition-all ${
                    isActive ? 'text-coral' : 'text-gray-400'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <motion.div
                      animate={isActive ? { scale: 1.15, y: -2 } : { scale: 1, y: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    >
                      {isActive ? (
                        <div className="w-8 h-8 rounded-xl gradient-coral flex items-center justify-center">
                          <item.icon size={16} className="text-white" />
                        </div>
                      ) : (
                        <item.icon size={20} />
                      )}
                    </motion.div>
                    <span className={`text-[10px] mt-1 font-medium ${isActive ? 'text-coral' : ''}`}>
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      </motion.nav>
    </div>
  );
}
