import { PageTransition } from '../../components/ui/PageTransition';
import { GlassCard } from '../../components/ui/GlassCard';
import { Badge } from '../../components/ui/Badge';
import { funnelData, sponsors, matchmakingScores } from '../../data/mockData';
import { TrendingDown, DollarSign, Network } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
} from 'recharts';
import { motion } from 'framer-motion';

export function Analytics() {
  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Session Drop-off Funnel */}
        <GlassCard variant="heavy">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-coral/10 flex items-center justify-center">
              <TrendingDown size={18} className="text-coral" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-deep-blue">Session Drop-off Funnel</h3>
              <p className="text-sm text-gray-400">Attendee retention across the day</p>
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={funnelData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: '#e2e8f0' }}
                />
                <YAxis
                  type="category"
                  dataKey="stage"
                  tick={{ fill: '#1B2A4A', fontSize: 12, fontWeight: 600 }}
                  tickLine={false}
                  axisLine={false}
                  width={100}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(255,255,255,0.95)',
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                    padding: '12px 16px',
                  }}
                  formatter={(value) => [`${value} attendees`, 'Count']}
                />
                <Bar dataKey="count" radius={[0, 12, 12, 0]} barSize={36}>
                  {funnelData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-6 mt-4 pt-4 border-t border-gray-100">
            <div>
              <span className="text-xs text-gray-400">Overall Retention</span>
              <p className="text-lg font-bold text-deep-blue">
                {((funnelData[funnelData.length - 1].count / funnelData[0].count) * 100).toFixed(1)}%
              </p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Biggest Drop</span>
              <p className="text-lg font-bold text-coral">Registered → Morning</p>
            </div>
            <div>
              <span className="text-xs text-gray-400">Best Retention</span>
              <p className="text-lg font-bold text-emerald-600">Morning → Lunch</p>
            </div>
          </div>
        </GlassCard>

        {/* Sponsor ROI Grid */}
        <GlassCard variant="heavy">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-orange/10 flex items-center justify-center">
              <DollarSign size={18} className="text-orange" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-deep-blue">Sponsor ROI & CPL</h3>
              <p className="text-sm text-gray-400">Performance metrics for all sponsors</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-semibold text-gray-400 pb-3 pl-2">Sponsor</th>
                  <th className="text-left text-xs font-semibold text-gray-400 pb-3">Tier</th>
                  <th className="text-right text-xs font-semibold text-gray-400 pb-3">Impressions</th>
                  <th className="text-right text-xs font-semibold text-gray-400 pb-3">QR Scans</th>
                  <th className="text-right text-xs font-semibold text-gray-400 pb-3">CPL</th>
                  <th className="text-right text-xs font-semibold text-gray-400 pb-3 pr-2">ROI Score</th>
                </tr>
              </thead>
              <tbody>
                {sponsors.map((sponsor, i) => {
                  const cpl = (sponsor.sponsorshipCost / sponsor.qrScans).toFixed(2);
                  const roi = ((sponsor.qrScans / sponsor.impressions) * 100).toFixed(1);
                  const tierColors = {
                    platinum: 'purple',
                    gold: 'gold',
                    silver: 'gray',
                    bronze: 'orange',
                  } as const;

                  return (
                    <motion.tr
                      key={sponsor.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-gray-50 hover:bg-coral/5 transition-colors"
                    >
                      <td className="py-3 pl-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{sponsor.logo}</span>
                          <span className="text-sm font-semibold text-deep-blue">{sponsor.name}</span>
                        </div>
                      </td>
                      <td className="py-3">
                        <Badge variant={tierColors[sponsor.tier]}>{sponsor.tier}</Badge>
                      </td>
                      <td className="py-3 text-right text-sm font-medium text-deep-blue">
                        {sponsor.impressions.toLocaleString()}
                      </td>
                      <td className="py-3 text-right text-sm font-medium text-deep-blue">
                        {sponsor.qrScans.toLocaleString()}
                      </td>
                      <td className="py-3 text-right">
                        <span className="text-sm font-bold text-coral">${cpl}</span>
                      </td>
                      <td className="py-3 text-right pr-2">
                        <span className={`text-sm font-bold ${Number(roi) > 3.5 ? 'text-emerald-600' : 'text-orange'}`}>
                          {roi}%
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </GlassCard>

        {/* Matchmaking Quality Score */}
        <GlassCard variant="heavy">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
              <Network size={18} className="text-purple-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-deep-blue">Matchmaking Quality Score</h3>
              <p className="text-sm text-gray-400">How well different attendee tiers are connecting</p>
            </div>
          </div>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={matchmakingScores} margin={{ top: 20, right: 40, bottom: 20, left: 40 }}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis
                  dataKey="category"
                  tick={{ fill: '#1B2A4A', fontSize: 11, fontWeight: 600 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: '#94a3b8', fontSize: 10 }}
                />
                <Radar
                  name="Junior ↔ Senior"
                  dataKey="juniorSenior"
                  stroke="#FF6B6B"
                  fill="#FF6B6B"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
                <Radar
                  name="Investor ↔ Startup"
                  dataKey="investorStartup"
                  stroke="#FF9F43"
                  fill="#FF9F43"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
                <Radar
                  name="Designer ↔ Dev"
                  dataKey="designerDev"
                  stroke="#4D96FF"
                  fill="#4D96FF"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
                <Radar
                  name="Mentor ↔ Mentee"
                  dataKey="mentorMentee"
                  stroke="#6BCB77"
                  fill="#6BCB77"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
                <Legend
                  iconType="circle"
                  wrapperStyle={{ fontSize: 12, paddingTop: 16 }}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(255,255,255,0.95)',
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                    padding: '12px 16px',
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-gray-100">
            {[
              { label: 'Junior ↔ Senior', score: 54, color: 'text-coral' },
              { label: 'Investor ↔ Startup', score: 68, color: 'text-orange' },
              { label: 'Designer ↔ Dev', score: 72, color: 'text-blue-500' },
              { label: 'Mentor ↔ Mentee', score: 69, color: 'text-emerald-500' },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <p className={`text-2xl font-bold ${item.color}`}>{item.score}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.label}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
