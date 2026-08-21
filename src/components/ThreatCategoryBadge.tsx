import React from 'react';
import { ThreatType } from '../types';

interface Props {
  threatType: ThreatType;
  className?: string;
}

export const ThreatCategoryBadge: React.FC<Props> = ({ threatType, className = '' }) => {
  let styleClasses = 'bg-[#161618] text-[#a1a1aa] border-[#26262a]';
  let label = threatType;

  switch (threatType) {
    case 'PHISHING':
      styleClasses = 'bg-[#ef4444]/10 text-[#ef4444] border-[#ef4444]/30';
      label = 'Phishing';
      break;
    case 'SCAM_FRAUD':
      styleClasses = 'bg-[#f97316]/10 text-[#f97316] border-[#f97316]/30';
      label = 'Scam / Fraud';
      break;
    case 'MALICIOUS_URL':
      styleClasses = 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      label = 'Malicious URL';
      break;
    case 'SUSPICIOUS_ATTACHMENT':
      styleClasses = 'bg-[#f97316]/10 text-[#f97316] border-[#f97316]/30';
      label = 'Suspicious Attachment';
      break;
    case 'IMPERSONATION':
      styleClasses = 'bg-pink-500/10 text-pink-400 border-pink-500/30';
      label = 'Brand Impersonation';
      break;
    case 'SPAM':
      styleClasses = 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      label = 'Spam';
      break;
    case 'MULTI_THREAT':
      styleClasses = 'bg-[#ef4444]/15 text-[#ef4444] border-[#ef4444]/40 font-bold';
      label = 'Multi-Threat Matrix';
      break;
    case 'SAFE':
      styleClasses = 'bg-[#22c55e]/10 text-[#22c55e] border-[#22c55e]/30';
      label = 'Safe Email';
      break;
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${styleClasses} ${className}`}>
      {label}
    </span>
  );
};
