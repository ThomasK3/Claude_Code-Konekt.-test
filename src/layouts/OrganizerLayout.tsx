import { NavLink, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  Settings,
  Zap,
  LogOut,
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { mainEvent } from '../data/mockData';

const navItems = [
  { to: '/org', icon: LayoutDashboard, label: 'Operations', end: true },
  { to: '/org/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/org/attendees', icon: Users, label: 'Attendees' },
  { to: '/org/settings', icon: Settings, label: 'Settings' },
];

export function OrganizerLayout() {
  const setRole = useStore((s) => s.setRole);

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Floating Sidebar */}
      <motion.aside
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="fixed left-4 top-4 bottom-4 w-[220px] glass-heavy rounded-3xl shadow-float z-40 flex flex-col overflow-hidden"
      >
        {/* Brand */}
        <div className="p-6 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl gradient-coral flex items-center justify-center">
              <Zap size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-deep-blue tracking-tight">Konekt.</h1>
              <p className="text-[10px] text-gray-400 font-medium -mt-0.5">ORGANIZER</p>
            </div>
          </div>
        </div>

        {/* Event Info */}
        <div className="px-4 mb-4">
          <div className="bg-gradient-to-br from-coral/10 to-orange/10 rounded-2xl p-3">
            <p className="text-xs font-bold text-deep-blue">{mainEvent.name}</p>
            <p className="text-[10px] text-gray-500 mt-0.5">{mainEvent.location}</p>
            <div className="flex items-center gap-1.5 mt-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-semibold text-emerald-600">LIVE NOW</span>
            </div>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/org'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'gradient-coral text-white shadow-coral-glow'
                    : 'text-gray-500 hover:text-deep-blue hover:bg-black/5'
                }`
              }
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Switch Role */}
        <div className="p-4 border-t border-gray-200/50">
          <button
            onClick={() => setRole('attendee')}
            className="flex items-center gap-2 text-xs text-gray-400 hover:text-coral transition-colors w-full px-3 py-2 rounded-xl hover:bg-coral/5"
          >
            <LogOut size={14} />
            <span>Switch to Attendee</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 ml-[252px]">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 px-6 py-4">
          <div className="glass-heavy rounded-2xl shadow-glass px-6 py-3 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-deep-blue">Dashboard</h2>
              <p className="text-xs text-gray-400">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-semibold text-deep-blue">Event Team</p>
                <p className="text-xs text-gray-400">{mainEvent.organizer}</p>
              </div>
              <div className="w-9 h-9 rounded-xl gradient-deep flex items-center justify-center text-white text-sm font-bold">
                K
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="px-6 pb-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
