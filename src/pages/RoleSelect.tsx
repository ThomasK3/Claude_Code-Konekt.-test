import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { LayoutDashboard, Smartphone, Zap, ArrowRight } from 'lucide-react';

export function RoleSelect() {
  const navigate = useNavigate();
  const setRole = useStore((s) => s.setRole);

  const handleSelect = (role: 'organizer' | 'attendee') => {
    setRole(role);
    navigate(role === 'organizer' ? '/org' : '/app');
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-6">
      {/* Background Decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-coral/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-orange/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-coral/5 blur-3xl" />
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative max-w-lg w-full"
      >
        {/* Logo */}
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
            className="w-16 h-16 rounded-2xl gradient-coral shadow-coral-glow flex items-center justify-center mx-auto mb-4"
          >
            <Zap size={28} className="text-white" />
          </motion.div>
          <h1 className="text-4xl font-bold text-deep-blue tracking-tight">Konekt.</h1>
          <p className="text-gray-400 mt-2 text-sm">Event Management & Attendee Networking</p>
        </div>

        {/* Role Cards */}
        <div className="space-y-4">
          <motion.button
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelect('organizer')}
            className="w-full glass-heavy rounded-3xl p-6 shadow-float text-left group cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl gradient-deep flex items-center justify-center flex-shrink-0 group-hover:shadow-lg transition-shadow">
                <LayoutDashboard size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-deep-blue">Organizer Dashboard</h3>
                <p className="text-sm text-gray-400 mt-0.5">
                  Real-time ops, analytics, CRM & sponsor management
                </p>
              </div>
              <ArrowRight size={20} className="text-gray-300 group-hover:text-coral group-hover:translate-x-1 transition-all" />
            </div>
            <div className="flex gap-2 mt-4">
              {['Desktop-optimized', 'B2B Powerhouse', 'Live Data'].map((tag) => (
                <span key={tag} className="text-[10px] px-2.5 py-1 rounded-full bg-deep-blue/5 text-deep-blue font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </motion.button>

          <motion.button
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelect('attendee')}
            className="w-full glass-heavy rounded-3xl p-6 shadow-float text-left group cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl gradient-coral flex items-center justify-center flex-shrink-0 group-hover:shadow-coral-glow transition-shadow">
                <Smartphone size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-deep-blue">Attendee Hub</h3>
                <p className="text-sm text-gray-400 mt-0.5">
                  Digital ticket, program, networking & gamification
                </p>
              </div>
              <ArrowRight size={20} className="text-gray-300 group-hover:text-coral group-hover:translate-x-1 transition-all" />
            </div>
            <div className="flex gap-2 mt-4">
              {['Mobile-first', 'App-like UX', 'Gamification'].map((tag) => (
                <span key={tag} className="text-[10px] px-2.5 py-1 rounded-full bg-coral/10 text-coral font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </motion.button>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-300 mt-8">
          Converge 2026 &middot; San Francisco, CA &middot; March 15
        </p>
      </motion.div>
    </div>
  );
}
