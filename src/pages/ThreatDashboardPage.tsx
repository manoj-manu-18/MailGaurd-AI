import React, { useState } from 'react';
import { Search, Filter, ShieldAlert, ArrowUpDown, Eye } from 'lucide-react';
import { ThreatAnalysis, ThreatType } from '../types';
import { ThreatSeverityBadge } from '../components/ThreatSeverityBadge';
import { ThreatCategoryBadge } from '../components/ThreatCategoryBadge';

interface Props {
  threats: ThreatAnalysis[];
  onSelectThreat: (threat: ThreatAnalysis) => void;
}

export const ThreatDashboardPage: React.FC<Props> = ({ threats, onSelectThreat }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [minRiskScore, setMinRiskScore] = useState<number>(0);

  const categories = [
    { id: 'ALL', label: 'All Incidents' },
    { id: 'PHISHING', label: 'Phishing' },
    { id: 'SCAM_FRAUD', label: 'Scam / Fraud' },
    { id: 'MALICIOUS_URL', label: 'Malicious URLs' },
    { id: 'SUSPICIOUS_ATTACHMENT', label: 'Attachments' },
    { id: 'IMPERSONATION', label: 'Impersonation' },
    { id: 'SAFE', label: 'Safe Emails' }
  ];

  const filteredThreats = threats.filter(t => {
    const matchesSearch =
      t.email.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.email.sender.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.email.sender.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'ALL' ||
      t.primaryThreat === selectedCategory ||
      t.threatTypes.includes(selectedCategory as ThreatType);

    const matchesRisk = t.riskScore.overallScore >= minRiskScore;

    return matchesSearch && matchesCategory && matchesRisk;
  });

  return (
    <div className="space-y-6 text-[#e4e4e7]">
      
      {/* Header */}
      <div className="pb-2 border-b border-[#26262a] flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#e4e4e7] tracking-tight flex items-center space-x-2">
            <ShieldAlert className="w-6 h-6 text-[#ef4444]" />
            <span>Threat Intelligence Database</span>
          </h1>
          <p className="text-xs text-[#a1a1aa] mt-1">Search, filter, and inspect analyzed email incidents</p>
        </div>

        <div className="text-xs text-[#a1a1aa] bg-[#161618] border border-[#26262a] px-3 py-1.5 rounded-lg">
          Showing <span className="font-bold text-[#e4e4e7]">{filteredThreats.length}</span> of <span className="font-bold text-[#e4e4e7]">{threats.length}</span> incidents
        </div>
      </div>

      {/* Controls Bar */}
      <div className="p-4 bg-[#161618] border border-[#26262a] rounded-xl space-y-4">
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-[#a1a1aa] absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by sender name, email, or subject..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-[#0a0a0b] border border-[#26262a] rounded-lg pl-9 pr-4 py-2 text-xs text-[#e4e4e7] placeholder-[#a1a1aa] focus:outline-none focus:border-[#3b82f6]"
            />
          </div>

          {/* Minimum Risk Slider */}
          <div className="flex items-center space-x-2 text-xs bg-[#0a0a0b] border border-[#26262a] px-3 py-2 rounded-lg">
            <Filter className="w-3.5 h-3.5 text-[#a1a1aa]" />
            <span className="text-[#a1a1aa]">Min Risk Score:</span>
            <span className="font-bold text-[#3b82f6] w-8">{minRiskScore}</span>
            <input
              type="range"
              min="0"
              max="90"
              step="10"
              value={minRiskScore}
              onChange={e => setMinRiskScore(Number(e.target.value))}
              className="w-24 accent-[#3b82f6] cursor-pointer"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 pt-1 border-t border-[#26262a]">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                selectedCategory === cat.id
                  ? 'bg-[#3b82f6] text-white border-[#3b82f6]'
                  : 'bg-[#0a0a0b] text-[#a1a1aa] border-[#26262a] hover:text-[#e4e4e7]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

      </div>

      {/* Threats Grid / List */}
      <div className="space-y-3">
        {filteredThreats.length === 0 ? (
          <div className="p-12 text-center bg-[#161618] border border-[#26262a] rounded-xl text-[#a1a1aa] space-y-2">
            <ShieldAlert className="w-8 h-8 mx-auto text-[#a1a1aa]" />
            <div className="font-semibold text-[#e4e4e7]">No matching threat incidents found</div>
            <p className="text-xs">Try adjusting your category filter or search keywords.</p>
          </div>
        ) : (
          filteredThreats.map(threat => (
            <div
              key={threat.id}
              onClick={() => onSelectThreat(threat)}
              className="p-4 bg-[#161618] border border-[#26262a] hover:border-[#3b82f6] rounded-xl transition cursor-pointer space-y-3 group"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <ThreatSeverityBadge severity={threat.riskScore.severity} />
                  <ThreatCategoryBadge threatType={threat.primaryThreat} />
                  <span className="text-[11px] text-[#a1a1aa]">Processed {new Date(threat.processedAt).toLocaleTimeString()}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <span className="text-[10px] uppercase text-[#a1a1aa] block">Risk Score</span>
                    <span className="text-sm font-bold text-[#ef4444]">{threat.riskScore.overallScore} / 100</span>
                  </div>

                  <button className="px-3 py-1.5 rounded-lg bg-[#0a0a0b] border border-[#26262a] group-hover:border-[#3b82f6] text-[#3b82f6] font-semibold text-xs flex items-center space-x-1 transition">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Inspect</span>
                  </button>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-[#e4e4e7] text-sm group-hover:text-[#3b82f6] transition">{threat.email.subject}</h3>
                <div className="text-xs text-[#a1a1aa] mt-0.5">
                  From: <span className="text-[#e4e4e7] font-semibold">{threat.email.sender.name}</span> &lt;{threat.email.sender.email}&gt;
                </div>
              </div>

              <div className="p-2.5 bg-[#0a0a0b] border border-[#26262a] rounded-lg text-xs text-[#a1a1aa] line-clamp-2">
                "{threat.aiExplanation.summary}"
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
