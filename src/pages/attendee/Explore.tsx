import { PageTransition } from '../../components/ui/PageTransition';
import { GlassCard } from '../../components/ui/GlassCard';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { exploreEvents } from '../../data/mockData';
import { useStore } from '../../store/useStore';
import { Calendar, MapPin, Users, Ticket, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function Explore() {
  const addToast = useStore((s) => s.addToast);

  const categoryColors: Record<string, string> = {
    Conference: 'blue',
    Design: 'purple',
    Startup: 'coral',
    DevOps: 'green',
  };

  return (
    <PageTransition>
      <div className="space-y-4 pt-2">
        <div>
          <h2 className="text-xl font-bold text-deep-blue">Explore Events</h2>
          <p className="text-sm text-gray-400 mt-0.5">Discover upcoming events near you</p>
        </div>

        {/* Featured Event */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative overflow-hidden rounded-3xl shadow-float"
        >
          <div
            className="h-48 bg-cover bg-center relative"
            style={{ backgroundImage: `url(${exploreEvents[0].coverImage})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <Badge variant="coral" size="md">Featured</Badge>
              <h3 className="text-xl font-bold text-white mt-2">{exploreEvents[0].name}</h3>
              <div className="flex items-center gap-3 text-white/80 text-xs mt-1.5">
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {exploreEvents[0].date}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={12} />
                  {exploreEvents[0].location}
                </span>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <Users size={12} />
                {exploreEvents[0].attendees.toLocaleString()} attending
              </span>
              <span className="flex items-center gap-1">
                <Ticket size={12} />
                {exploreEvents[0].price}
              </span>
            </div>
            <Button
              variant="primary"
              size="sm"
              icon={<ArrowRight size={14} />}
              onClick={() => addToast('Registration opened (mock)', 'info')}
            >
              Register
            </Button>
          </div>
        </motion.div>

        {/* Event Grid */}
        <div className="space-y-3">
          {exploreEvents.slice(1).map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard variant="heavy" padding="p-0" hover className="overflow-hidden">
                <div className="flex">
                  <div
                    className="w-28 h-28 bg-cover bg-center flex-shrink-0"
                    style={{ backgroundImage: `url(${event.coverImage})` }}
                  />
                  <div className="flex-1 p-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant={(categoryColors[event.category] || 'gray') as any} size="sm">
                          {event.category}
                        </Badge>
                        <span className="text-xs font-bold text-coral">{event.price}</span>
                      </div>
                      <h4 className="text-sm font-bold text-deep-blue leading-snug">{event.name}</h4>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar size={10} />
                        {event.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={10} />
                        {event.location}
                      </span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
