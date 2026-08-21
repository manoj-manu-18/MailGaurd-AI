import React from 'react';
import { SeverityLevel } from '../types';

interface Props {
  severity: SeverityLevel;
  className?: string;
}

export const ThreatSeverityBadge: React.FC<Props> = ({ severity, className = '' }) => {
  let styleClasses = 'bg-[#161618] text-[#a1a1aa] border-[#26262a]';

  switch (severity) {
    case 'CRITICAL':
      styleClasses = 'bg-[#ef4444]/10 text-[#ef4444] border-[#ef4444]/30';
      break;
    case 'HIGH':
      styleClasses = 'bg-[#f97316]/10 text-[#f97316] border-[#f97316]/30';
      break;
    case 'MEDIUM':
      styleClasses = 'bg-[#f97316]/10 text-[#f97316] border-[#f97316]/20';
      break;
    case 'LOW':
      styleClasses = 'bg-[#3b82f6]/10 text-[#3b82f6] border-[#3b82f6]/30';
      break;
    case 'SAFE':
      styleClasses = 'bg-[#22c55e]/10 text-[#22c55e] border-[#22c55e]/30';
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${styleClasses} ${className}`}>
      {severity}
    </span>
  );
};
