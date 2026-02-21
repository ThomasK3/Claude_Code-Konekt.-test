import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { Sparkles, Info, CheckCircle } from 'lucide-react';

export function ToastContainer() {
  const toasts = useStore((s) => s.toasts);

  const icons = {
    success: <CheckCircle size={18} />,
    info: <Info size={18} />,
    xp: <Sparkles size={18} />,
  };

  const colors = {
    success: 'bg-emerald-500',
    info: 'bg-deep-blue',
    xp: 'gradient-coral',
  };

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 80, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 80, scale: 0.9 }}
            className={`${colors[toast.type]} text-white px-5 py-3 rounded-2xl shadow-float flex items-center gap-3 min-w-[260px] pointer-events-auto`}
          >
            {icons[toast.type]}
            <span className="text-sm font-medium">{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
