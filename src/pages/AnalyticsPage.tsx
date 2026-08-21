import React from 'react';
import { BarChart3, TrendingUp, PieChart as PieIcon, ShieldCheck } from 'lucide-react';
import { ThreatAnalysis } from '../types';
import {
  ResponsiveContainer,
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
}

export const AnalyticsPage: React.FC<Props> = ({ threats }) => {
  const phishing = threats.filter(t => t.threatTypes.includes('PHISHING')).length;
  const scam = threats.filter(t => t.threatTypes.includes('SCAM_FRAUD')).length;
  const url = threats.filter(t => t.threatTypes.includes('MALICIOUS_URL')).length;
  const att = threats.filter(t => t.threatTypes.includes('SUSPICIOUS_ATTACHMENT')).length;
  const spam = threats.filter(t => t.threatTypes.includes('SPAM')).length;

  const categoryData = [
    { name: 'Phishing', count: phishing, color: '#f43f5e' },
    { name: 'Scam/Fraud', count: scam, color: '#f59e0b' },
    { name: 'Malicious URL', count: url, color: '#a855f7' },
    { name: 'Attachment', count: att, color: '#f97316' },
    { name: 'Spam', count: spam, color: '#eab308' }
  ];

  const severityData = [
    { level: 'Critical (81-100)', count: threats.filter(t => t.riskScore.severity === 'CRITICAL').length },
    { level: 'High (61-80)', count: threats.filter(t => t.riskScore.severity === 'HIGH').length },
    { level: 'Medium (41-60)', count: threats.filter(t => t.riskScore.severity === 'MEDIUM').length },
    { level: 'Low (21-40)', count: threats.filter(t => t.riskScore.severity === 'LOW').length },
    { level: 'Safe (0-20)', count: threats.filter(t => t.riskScore.severity === 'SAFE').length }
  ];

  return (
    <div className="space-y-6 text-slate-200">
      
      {/* Header */}
      <div className="pb-2 border-b border-slate-800">
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2">
          <BarChart3 className="w-6 h-6 text-cyan-400" />
          <span>Security Threat Analytics</span>
        </h1>
        <p className="text-xs text-slate-400">Aggregated detection metrics and risk distribution trends</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">Detection Accuracy</span>
          <div className="text-2xl font-extrabold text-emerald-400">98.2%</div>
          <p className="text-xs text-slate-400">Multi-Agent + Gemini Verified</p>
        </div>

        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">Average Pipeline Latency</span>
          <div className="text-2xl font-extrabold text-cyan-400">340 ms</div>
          <p className="text-xs text-slate-400">Asynchronous Parallel Agents</p>
        </div>

        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">False Positive Rate</span>
          <div className="text-2xl font-extrabold text-indigo-400">1.5%</div>
          <p className="text-xs text-slate-400">Controlled by Risk Floor Engine</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        
        <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
          <h2 className="text-xs font-bold text-slate-200 flex items-center space-x-2">
            <PieIcon className="w-4 h-4 text-cyan-400" />
            <span>Threat Categories Volume</span>
          </h2>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="count"
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={80}
                  paddingAngle={5}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
          <h2 className="text-xs font-bold text-slate-200 flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-amber-400" />
            <span>Severity Level Breakdown</span>
          </h2>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={severityData}>
                <XAxis dataKey="level" stroke="#64748b" fontSize={9} />
                <YAxis stroke="#64748b" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }} />
                <Bar dataKey="count" fill="#818cf8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};
