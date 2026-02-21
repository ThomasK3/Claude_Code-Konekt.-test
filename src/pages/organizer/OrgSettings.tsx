import { PageTransition } from '../../components/ui/PageTransition';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { mainEvent } from '../../data/mockData';
import { useStore } from '../../store/useStore';
import { Settings, Bell, Shield, Palette, Save } from 'lucide-react';

export function OrgSettings() {
  const addToast = useStore((s) => s.addToast);

  return (
    <PageTransition>
      <div className="space-y-6 max-w-3xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-coral/10 flex items-center justify-center">
            <Settings size={18} className="text-coral" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-deep-blue">Event Settings</h3>
            <p className="text-sm text-gray-400">Manage your event configuration</p>
          </div>
        </div>

        <GlassCard variant="heavy">
          <h4 className="text-sm font-bold text-deep-blue mb-4 flex items-center gap-2">
            <Palette size={16} className="text-coral" />
            Event Details
          </h4>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Event Name</label>
              <input
                type="text"
                defaultValue={mainEvent.name}
                className="w-full px-4 py-2.5 rounded-xl bg-white/60 border border-gray-200/50 text-sm text-deep-blue focus:outline-none focus:ring-2 focus:ring-coral/20"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Tagline</label>
              <input
                type="text"
                defaultValue={mainEvent.tagline}
                className="w-full px-4 py-2.5 rounded-xl bg-white/60 border border-gray-200/50 text-sm text-deep-blue focus:outline-none focus:ring-2 focus:ring-coral/20"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">Location</label>
                <input
                  type="text"
                  defaultValue={mainEvent.location}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/60 border border-gray-200/50 text-sm text-deep-blue focus:outline-none focus:ring-2 focus:ring-coral/20"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 mb-1 block">Venue</label>
                <input
                  type="text"
                  defaultValue={mainEvent.venue}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/60 border border-gray-200/50 text-sm text-deep-blue focus:outline-none focus:ring-2 focus:ring-coral/20"
                />
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="heavy">
          <h4 className="text-sm font-bold text-deep-blue mb-4 flex items-center gap-2">
            <Bell size={16} className="text-coral" />
            Notifications
          </h4>
          <div className="space-y-3">
            {['New check-ins', 'Session capacity alerts', 'Sponsor activity', 'Q&A moderation'].map(
              (item) => (
                <div key={item} className="flex items-center justify-between p-3 rounded-xl bg-white/50">
                  <span className="text-sm text-deep-blue">{item}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-coral" />
                  </label>
                </div>
              )
            )}
          </div>
        </GlassCard>

        <GlassCard variant="heavy">
          <h4 className="text-sm font-bold text-deep-blue mb-4 flex items-center gap-2">
            <Shield size={16} className="text-coral" />
            Security
          </h4>
          <div className="space-y-3">
            {['Require QR code for check-in', 'Enable two-factor auth', 'Restrict API access'].map(
              (item) => (
                <div key={item} className="flex items-center justify-between p-3 rounded-xl bg-white/50">
                  <span className="text-sm text-deep-blue">{item}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-coral" />
                  </label>
                </div>
              )
            )}
          </div>
        </GlassCard>

        <div className="flex justify-end">
          <Button
            variant="primary"
            icon={<Save size={16} />}
            onClick={() => addToast('Settings saved (mock)', 'success')}
          >
            Save Changes
          </Button>
        </div>
      </div>
    </PageTransition>
  );
}
