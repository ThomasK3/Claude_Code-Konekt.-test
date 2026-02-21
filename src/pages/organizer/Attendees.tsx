import { useState, useMemo } from 'react';
import { PageTransition } from '../../components/ui/PageTransition';
import { GlassCard } from '../../components/ui/GlassCard';
import { Badge } from '../../components/ui/Badge';
import { Avatar } from '../../components/ui/Avatar';
import { Button } from '../../components/ui/Button';
import { useStore } from '../../store/useStore';
import {
  Search,
  Download,
  Filter,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  Users,
} from 'lucide-react';
import { motion } from 'framer-motion';

const PAGE_SIZE = 15;

export function Attendees() {
  const attendees = useStore((s) => s.attendees);
  const addToast = useStore((s) => s.addToast);
  const [search, setSearch] = useState('');
  const [filterTier, setFilterTier] = useState<string>('all');
  const [filterCheckin, setFilterCheckin] = useState<string>('all');
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    return attendees.filter((a) => {
      const matchSearch =
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.company.toLowerCase().includes(search.toLowerCase()) ||
        a.email.toLowerCase().includes(search.toLowerCase());
      const matchTier = filterTier === 'all' || a.tier === filterTier;
      const matchCheckin =
        filterCheckin === 'all' ||
        (filterCheckin === 'checked' && a.checkedIn) ||
        (filterCheckin === 'pending' && !a.checkedIn);
      return matchSearch && matchTier && matchCheckin;
    });
  }, [attendees, search, filterTier, filterCheckin]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const handleExport = () => {
    addToast('CSV export started (mock)', 'success');
  };

  const tierColors = {
    vip: 'coral',
    general: 'blue',
    speaker: 'purple',
    sponsor: 'gold',
    student: 'green',
  } as const;

  return (
    <PageTransition>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-coral/10 flex items-center justify-center">
              <Users size={18} className="text-coral" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-deep-blue">CRM & Attendees</h3>
              <p className="text-sm text-gray-400">{filtered.length} of {attendees.length} attendees</p>
            </div>
          </div>
          <Button
            variant="primary"
            size="sm"
            icon={<Download size={14} />}
            onClick={handleExport}
          >
            Export CSV
          </Button>
        </div>

        {/* Filters */}
        <GlassCard variant="heavy" padding="p-4">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex-1 min-w-[200px] relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, company, or email..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(0); }}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/60 border border-gray-200/50 text-sm text-deep-blue placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-coral/20 focus:border-coral/30"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter size={14} className="text-gray-400" />
              <select
                value={filterTier}
                onChange={(e) => { setFilterTier(e.target.value); setPage(0); }}
                className="px-3 py-2.5 rounded-xl bg-white/60 border border-gray-200/50 text-sm text-deep-blue focus:outline-none focus:ring-2 focus:ring-coral/20"
              >
                <option value="all">All Tiers</option>
                <option value="vip">VIP</option>
                <option value="general">General</option>
                <option value="speaker">Speaker</option>
                <option value="sponsor">Sponsor</option>
                <option value="student">Student</option>
              </select>
              <select
                value={filterCheckin}
                onChange={(e) => { setFilterCheckin(e.target.value); setPage(0); }}
                className="px-3 py-2.5 rounded-xl bg-white/60 border border-gray-200/50 text-sm text-deep-blue focus:outline-none focus:ring-2 focus:ring-coral/20"
              >
                <option value="all">All Status</option>
                <option value="checked">Checked In</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </GlassCard>

        {/* Table */}
        <GlassCard variant="heavy" padding="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-semibold text-gray-400 px-4 py-3">Attendee</th>
                  <th className="text-left text-xs font-semibold text-gray-400 px-4 py-3">Company</th>
                  <th className="text-left text-xs font-semibold text-gray-400 px-4 py-3">Tier</th>
                  <th className="text-left text-xs font-semibold text-gray-400 px-4 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-gray-400 px-4 py-3">Dietary</th>
                  <th className="text-left text-xs font-semibold text-gray-400 px-4 py-3">T-Shirt</th>
                  <th className="text-right text-xs font-semibold text-gray-400 px-4 py-3">XP</th>
                </tr>
              </thead>
              <tbody>
                {paged.map((attendee, i) => (
                  <motion.tr
                    key={attendee.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                    className="border-b border-gray-50 hover:bg-coral/5 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar src={attendee.avatar} alt={attendee.name} size="sm" />
                        <div>
                          <p className="text-sm font-semibold text-deep-blue">{attendee.name}</p>
                          <p className="text-xs text-gray-400">{attendee.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-sm text-deep-blue">{attendee.company}</p>
                      <p className="text-xs text-gray-400">{attendee.title}</p>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={tierColors[attendee.tier]}>{attendee.tier}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      {attendee.checkedIn ? (
                        <div className="flex items-center gap-1.5">
                          <UserCheck size={14} className="text-emerald-500" />
                          <span className="text-xs font-medium text-emerald-600">Checked In</span>
                        </div>
                      ) : (
                        <span className="text-xs font-medium text-gray-400">Pending</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-gray-600">{attendee.dietaryRestrictions}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs font-medium text-gray-600">{attendee.tshirtSize}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="text-sm font-bold text-coral">{attendee.xp}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
            <p className="text-xs text-gray-400">
              Showing {page * PAGE_SIZE + 1} - {Math.min((page + 1) * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage(Math.max(0, page - 1))}
                disabled={page === 0}
                className="p-2 rounded-xl hover:bg-black/5 disabled:opacity-30 text-gray-500"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-sm font-medium text-deep-blue">
                {page + 1} / {totalPages}
              </span>
              <button
                onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                disabled={page >= totalPages - 1}
                className="p-2 rounded-xl hover:bg-black/5 disabled:opacity-30 text-gray-500"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
