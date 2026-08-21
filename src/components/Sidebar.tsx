import React from 'react';
import {
  LayoutDashboard,
  ShieldAlert,
  Sparkles,
  BarChart3,
  MessageSquareCode,
  Link2,
  Activity,
  GraduationCap,
  Settings,
  Home
} from 'lucide-react';

interface Props {
  activeView: string;
  onNavigate: (view: string) => void;
  threatsCount: number;
}

export const Sidebar: React.FC<Props> = ({ activeView, onNavigate, threatsCount }) => {
  const navItems = [
    { id: 'dashboard', label: 'SOC Dashboard', icon: LayoutDashboard },
    { id: 'threats', label: 'Threat Intelligence', icon: ShieldAlert, badge: threatsCount },
    { id: 'demo', label: 'Demo Pipeline', icon: Sparkles, highlight: true },
    { id: 'analytics', label: 'Analytics & Trends', icon: BarChart3 },
    { id: 'feedback', label: 'Human Feedback', icon: MessageSquareCode },
    { id: 'connected-accounts', label: 'Connected Gmail', icon: Link2 },
    { id: 'health', label: 'System Health', icon: Activity },
    { id: 'research', label: 'Academic Research', icon: GraduationCap },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'landing', label: 'Project Portal', icon: Home }
  ];

  return (
    <aside className="w-60 bg-[#0a0a0b] border-r border-[#26262a] text-[#a1a1aa] flex flex-col justify-between shrink-0 min-h-[calc(100vh-4rem)] p-4">
      <div className="space-y-1">
        <div className="px-3 py-2 text-[10px] uppercase font-bold tracking-wider text-[#a1a1aa]/70">
          Navigation Menu
        </div>
        
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-[#161618] text-[#e4e4e7] border border-[#26262a] shadow-sm'
                  : item.highlight
                  ? 'text-[#3b82f6] hover:bg-[#161618] border border-transparent hover:border-[#26262a]'
                  : 'text-[#a1a1aa] hover:text-[#e4e4e7] hover:bg-[#161618]'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#3b82f6]' : 'text-[#a1a1aa]'}`} />
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && item.badge > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#ef4444]/10 text-[#ef4444] border border-[#ef4444]/20">
                  {item.badge}
                </span>
              )}

              {item.highlight && !isActive && (
                <span className="w-2 h-2 rounded-full bg-[#3b82f6] animate-ping" />
              )}
            </button>
          );
        })}
      </div>

      <div className="p-3 bg-[#161618] border border-[#26262a] rounded-xl text-center space-y-1">
        <div className="text-[11px] font-bold text-[#e4e4e7]">MailGuard AI Engine</div>
        <div className="text-[10px] text-[#a1a1aa]">Multi-Agent + GenAI Threat Defense</div>
        <div className="pt-1 flex items-center justify-center space-x-1 text-[10px] text-[#22c55e] font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse" />
          <span>Protection Active</span>
        </div>
      </div>
    </aside>
  );
};
