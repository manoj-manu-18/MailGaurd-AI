import React from 'react';
import {
  ShieldAlert,
  Mail,
  AlertTriangle,
  FileWarning,
  Link,
  Lock,
  ArrowUpRight,
  TrendingUp,
  Clock,
  ExternalLink
} from 'lucide-react';
import { ThreatAnalysis } from '../types';
import { ThreatSeverityBadge } from '../components/ThreatSeverityBadge';
import { ThreatCategoryBadge } from '../components/ThreatCategoryBadge';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface Props {
  threats: ThreatAnalysis[];
  onSelectThreat: (threat: ThreatAnalysis) => void;
  onNavigate: (view: string) => void;
}

export const DashboardPage: React.FC<Props> = ({ threats, onSelectThreat, onNavigate }) => {
  const totalAnalyzed = threats.length;
  const totalThreats = threats.filter(t => t.riskScore.severity !== 'SAFE').length;
  const criticalThreats = threats.filter(t => t.riskScore.severity === 'CRITICAL').length;
  const phishingCount = threats.filter(t => t.threatTypes.includes('PHISHING')).length;
  const spamCount = threats.filter(t => t.threatTypes.includes('SPAM')).length;
  const scamCount = threats.filter(t => t.threatTypes.includes('SCAM_FRAUD')).length;
  const urlCount = threats.filter(t => t.threatTypes.includes('MALICIOUS_URL')).length;
  const attachmentCount = threats.filter(t => t.threatTypes.includes('SUSPICIOUS_ATTACHMENT')).length;

  // Chart data 1: Category distribution
  const pieData = [
    { name: 'Phishing', value: phishingCount, color: '#f43f5e' },
    { name: 'Scam/Fraud', value: scamCount, color: '#f59e0b' },
    { name: 'Malicious URL', value: urlCount, color: '#a855f7' },
    { name: 'Attachment', value: attachmentCount, color: '#f97316' },
    { name: 'Spam', value: spamCount, color: '#eab308' }
  ].filter(d => d.value > 0);

  // Chart data 2: Risk score distribution histogram
  const riskHistogram = [
    { range: '0-20 (Safe)', count: threats.filter(t => t.riskScore.overallScore <= 20).length },
    { range: '21-40 (Low)', count: threats.filter(t => t.riskScore.overallScore >= 21 && t.riskScore.overallScore <= 40).length },
    { range: '41-60 (Med)', count: threats.filter(t => t.riskScore.overallScore >= 41 && t.riskScore.overallScore <= 60).length },
    { range: '61-80 (High)', count: threats.filter(t => t.riskScore.overallScore >= 61 && t.riskScore.overallScore <= 80).length },
    { range: '81-100 (Crit)', count: threats.filter(t => t.riskScore.overallScore >= 81).length }
  ];

  // Chart data 3: Mock 7-day timeline
  const trendData = [
    { day: 'Mon', totalEmails: 18, threatsDetected: 1 },
    { day: 'Tue', totalEmails: 24, threatsDetected: 2 },
    { day: 'Wed', totalEmails: 30, threatsDetected: 1 },
    { day: 'Thu', totalEmails: 22, threatsDetected: 0 },
    { day: 'Fri', totalEmails: 28, threatsDetected: 3 },
    { day: 'Sat', totalEmails: 12, threatsDetected: 1 },
    { day: 'Sun', totalEmails: totalAnalyzed, threatsDetected: totalThreats }
  ];

  return (
    <div className="space-y-6 text-[#e4e4e7]">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-[#26262a]">
        <div>
          <h1 className="text-2xl font-bold text-[#e4e4e7] tracking-tight flex items-center space-x-2">
            <span>SOC Security Console</span>
            <span className="px-3 py-1 text-xs rounded-full bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/20 font-semibold inline-flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
              <span>LIVE FEED</span>
            </span>
          </h1>
          <p className="text-xs text-[#a1a1aa] mt-1">Real-time GenAI threat monitoring and multi-agent incident overview</p>
        </div>

        <button
          onClick={() => onNavigate('demo')}
          className="px-4 py-2 rounded-lg bg-[#3b82f6] hover:bg-blue-600 text-white text-xs font-semibold transition flex items-center space-x-1.5"
        >
          <span>Run Demo Analysis</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 8 Primary SOC Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        
        <div className="p-4 bg-[#161618] border border-[#26262a] rounded-xl space-y-1">
          <div className="flex items-center justify-between text-[#a1a1aa]">
            <span className="text-[10px] font-semibold uppercase tracking-wider">Analyzed</span>
            <Mail className="w-3.5 h-3.5 text-[#a1a1aa]" />
          </div>
          <div className="text-2xl font-bold text-[#e4e4e7]">{totalAnalyzed}</div>
          <div className="text-[10px] text-[#a1a1aa]">Total processed</div>
        </div>

        <div className="p-4 bg-[#161618] border border-[#26262a] rounded-xl space-y-1">
          <div className="flex items-center justify-between text-[#a1a1aa]">
            <span className="text-[10px] font-semibold uppercase tracking-wider">Threats</span>
            <ShieldAlert className="w-3.5 h-3.5 text-[#f97316]" />
          </div>
          <div className="text-2xl font-bold text-[#f97316]">{totalThreats}</div>
          <div className="text-[10px] text-[#f97316]/80 font-medium">Action required</div>
        </div>

        <div className="p-4 bg-[#161618] border border-[#26262a] rounded-xl space-y-1">
          <div className="flex items-center justify-between text-[#a1a1aa]">
            <span className="text-[10px] font-semibold uppercase tracking-wider">Critical</span>
            <AlertTriangle className="w-3.5 h-3.5 text-[#ef4444]" />
          </div>
          <div className="text-2xl font-bold text-[#ef4444]">{criticalThreats}</div>
          <div className="text-[10px] text-[#a1a1aa]">Score &gt;= 81</div>
        </div>

        <div className="p-4 bg-[#161618] border border-[#26262a] rounded-xl space-y-1">
          <div className="flex items-center justify-between text-[#a1a1aa]">
            <span className="text-[10px] font-semibold uppercase tracking-wider">Phishing</span>
            <Lock className="w-3.5 h-3.5 text-[#ef4444]" />
          </div>
          <div className="text-2xl font-bold text-[#ef4444]">{phishingCount}</div>
          <div className="text-[10px] text-[#a1a1aa]">Credential theft</div>
        </div>

        <div className="p-4 bg-[#161618] border border-[#26262a] rounded-xl space-y-1">
          <div className="flex items-center justify-between text-[#a1a1aa]">
            <span className="text-[10px] font-semibold uppercase tracking-wider">Spam</span>
            <Mail className="w-3.5 h-3.5 text-[#a1a1aa]" />
          </div>
          <div className="text-2xl font-bold text-[#e4e4e7]">{spamCount}</div>
          <div className="text-[10px] text-[#a1a1aa]">Promo / Bulk</div>
        </div>

        <div className="p-4 bg-[#161618] border border-[#26262a] rounded-xl space-y-1">
          <div className="flex items-center justify-between text-[#a1a1aa]">
            <span className="text-[10px] font-semibold uppercase tracking-wider">Scams</span>
            <AlertTriangle className="w-3.5 h-3.5 text-[#f97316]" />
          </div>
          <div className="text-2xl font-bold text-[#f97316]">{scamCount}</div>
          <div className="text-[10px] text-[#a1a1aa]">Fraud / Wire</div>
        </div>

        <div className="p-4 bg-[#161618] border border-[#26262a] rounded-xl space-y-1">
          <div className="flex items-center justify-between text-[#a1a1aa]">
            <span className="text-[10px] font-semibold uppercase tracking-wider">Bad URLs</span>
            <Link className="w-3.5 h-3.5 text-[#3b82f6]" />
          </div>
          <div className="text-2xl font-bold text-[#3b82f6]">{urlCount}</div>
          <div className="text-[10px] text-[#a1a1aa]">IP / Shortened</div>
        </div>

        <div className="p-4 bg-[#161618] border border-[#26262a] rounded-xl space-y-1">
          <div className="flex items-center justify-between text-[#a1a1aa]">
            <span className="text-[10px] font-semibold uppercase tracking-wider">Payloads</span>
            <FileWarning className="w-3.5 h-3.5 text-[#f97316]" />
          </div>
          <div className="text-2xl font-bold text-[#f97316]">{attachmentCount}</div>
          <div className="text-[10px] text-[#a1a1aa]">Executables</div>
        </div>

      </div>

      {/* Analytics Visualization Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Chart 1: Threat Trend Over Time */}
        <div className="p-4 bg-[#161618] border border-[#26262a] rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#e4e4e7] flex items-center space-x-1.5">
              <TrendingUp className="w-4 h-4 text-[#3b82f6]" />
              <span>Threat Volume Trend</span>
            </h3>
            <span className="text-[10px] text-[#a1a1aa]">Last 7 Days</span>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="threatGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#a1a1aa" fontSize={10} />
                <YAxis stroke="#a1a1aa" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: '#161618', borderColor: '#26262a', borderRadius: '8px', fontSize: '11px', color: '#e4e4e7' }} />
                <Area type="monotone" dataKey="threatsDetected" stroke="#ef4444" fillOpacity={1} fill="url(#threatGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Category Distribution Pie */}
        <div className="p-4 bg-[#161618] border border-[#26262a] rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#e4e4e7] flex items-center space-x-1.5">
              <ShieldAlert className="w-4 h-4 text-[#f97316]" />
              <span>Threat Categories Breakdown</span>
            </h3>
            <span className="text-[10px] text-[#a1a1aa]">Distribution</span>
          </div>

          <div className="h-48 w-full flex items-center justify-center">
            {pieData.length === 0 ? (
              <div className="text-xs text-[#a1a1aa]">No active threats detected</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={35}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#161618', borderColor: '#26262a', borderRadius: '8px', fontSize: '11px', color: '#e4e4e7' }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Chart 3: Risk Score Distribution Bar */}
        <div className="p-4 bg-[#161618] border border-[#26262a] rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold text-[#e4e4e7] flex items-center space-x-1.5">
              <AlertTriangle className="w-4 h-4 text-[#ef4444]" />
              <span>Risk Score Distribution</span>
            </h3>
            <span className="text-[10px] text-[#a1a1aa]">Histogram</span>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskHistogram}>
                <XAxis dataKey="range" stroke="#a1a1aa" fontSize={9} />
                <YAxis stroke="#a1a1aa" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: '#161618', borderColor: '#26262a', borderRadius: '8px', fontSize: '11px', color: '#e4e4e7' }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Recent Threats Table */}
      <div className="bg-[#161618] border border-[#26262a] rounded-xl overflow-hidden">
        <div className="p-4 border-b border-[#26262a] flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#e4e4e7]">Recent Mailbox Events</h2>
            <p className="text-xs text-[#a1a1aa]">Live Feed - click any threat row for multi-agent evidence</p>
          </div>

          <button
            onClick={() => onNavigate('threats')}
            className="text-xs text-[#3b82f6] hover:underline font-semibold flex items-center space-x-1"
          >
            <span>View All Threat Logs</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#e4e4e7]">
            <thead className="bg-[#161618] text-[#a1a1aa] uppercase text-[10px] font-semibold border-b border-[#26262a]">
              <tr>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Sender</th>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3 text-center">Risk Score</th>
                <th className="px-4 py-3">Severity</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#26262a]">
              {threats.map(threat => (
                <tr
                  key={threat.id}
                  onClick={() => onSelectThreat(threat)}
                  className="hover:bg-white/[0.02] cursor-pointer transition"
                >
                  <td className="px-4 py-3 whitespace-nowrap text-[#a1a1aa] text-[11px] flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-[#a1a1aa]" />
                    <span>{new Date(threat.processedAt).toLocaleTimeString()}</span>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap max-w-[150px] truncate">
                    <div className="font-semibold text-[#e4e4e7] truncate">{threat.email.sender.name}</div>
                    <div className="text-[10px] text-[#a1a1aa] truncate">{threat.email.sender.email}</div>
                  </td>

                  <td className="px-4 py-3 max-w-[220px] truncate">
                    <span className="text-[#e4e4e7] font-medium">{threat.email.subject}</span>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">
                    <ThreatCategoryBadge threatType={threat.primaryThreat} />
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap text-center">
                    <span className={`font-bold ${threat.riskScore.overallScore >= 80 ? 'text-[#ef4444]' : threat.riskScore.overallScore >= 50 ? 'text-[#f97316]' : 'text-[#22c55e]'}`}>
                      {threat.riskScore.overallScore} / 100
                    </span>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">
                    <ThreatSeverityBadge severity={threat.riskScore.severity} />
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      threat.status === 'APPROVED' ? 'bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/30' :
                      threat.status === 'REJECTED' ? 'bg-[#161618] text-[#a1a1aa] border border-[#26262a]' :
                      'bg-[#f97316]/10 text-[#f97316] border border-[#f97316]/30'
                    }`}>
                      {threat.status === 'PENDING_REVIEW' ? 'PENDING' : threat.status}
                    </span>
                  </td>

                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    <span className="text-[#3b82f6] font-semibold text-[11px] hover:underline">
                      Inspect &rarr;
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
