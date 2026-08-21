import React, { useState } from 'react';
import { ShieldCheck, Bell, Volume2, VolumeX, Mail, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';
import { GmailAccountState, NotificationItem, UserProfile } from '../types';

interface Props {
  user: UserProfile | null;
  gmailAccount: GmailAccountState | null;
  notifications: NotificationItem[];
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigate: (view: string) => void;
  onRefreshData: () => void;
  activeView: string;
}

export const Navbar: React.FC<Props> = ({
  user,
  gmailAccount,
  notifications,
  soundEnabled,
  onToggleSound,
  onNavigate,
  onRefreshData,
  activeView
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-40 bg-[#0a0a0b]/90 backdrop-blur-md border-b border-[#26262a] text-[#e4e4e7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="w-10 h-10 rounded-lg bg-[#3b82f6] flex items-center justify-center shadow-md">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight text-[#e4e4e7]">MailGuard <span className="text-[#3b82f6] font-extrabold">AI</span></span>
                <span className="px-1.5 py-0.5 text-[10px] uppercase tracking-wider font-extrabold bg-[#161618] text-[#3b82f6] border border-[#26262a] rounded">SOC v2.5</span>
              </div>
              <p className="text-[11px] text-[#a1a1aa] hidden sm:block">GenAI Intelligent Gmail Threat Defense</p>
            </div>
          </div>

          {/* Right Status Actions */}
          <div className="flex items-center space-x-3">

            {/* DEMO MODE Badge */}
            <button
              onClick={() => onNavigate('demo')}
              className={`px-3 py-1 text-xs font-semibold rounded-full border transition-all flex items-center space-x-1.5 ${
                activeView === 'demo'
                  ? 'bg-[#3b82f6]/10 text-[#3b82f6] border-[#3b82f6]/40'
                  : 'bg-[#161618] text-[#a1a1aa] border-[#26262a] hover:border-[#3b82f6]/50'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#3b82f6] animate-pulse" />
              <span>DEMO MODE</span>
            </button>

            {/* Gmail Connection Status */}
            <div 
              onClick={() => onNavigate('connected-accounts')}
              className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-[#161618] border border-[#26262a] text-xs cursor-pointer hover:border-slate-700 transition"
            >
              <Mail className="w-3.5 h-3.5 text-[#a1a1aa]" />
              <span className="text-[#e4e4e7] truncate max-w-[140px]">
                {gmailAccount?.email || 'Not Connected'}
              </span>
              <span className={`w-2 h-2 rounded-full ${gmailAccount?.isConnected ? 'bg-[#22c55e] shadow-sm shadow-emerald-400' : 'bg-[#ef4444]'}`} />
            </div>

            {/* Audio sound toggle */}
            <button
              onClick={onToggleSound}
              title={soundEnabled ? 'Threat Alert Sound Enabled' : 'Threat Alert Sound Muted'}
              className={`p-2 rounded-lg border text-xs transition ${
                soundEnabled 
                  ? 'bg-[#161618] text-[#3b82f6] border-[#3b82f6]/40 hover:bg-[#26262a]' 
                  : 'bg-[#161618] text-[#a1a1aa] border-[#26262a] hover:text-[#e4e4e7]'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Refresh Data */}
            <button
              onClick={onRefreshData}
              title="Refresh Security Scan Data"
              className="p-2 rounded-lg bg-[#161618] border border-[#26262a] text-[#a1a1aa] hover:text-[#e4e4e7] hover:border-slate-700 transition"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-lg bg-[#161618] border border-[#26262a] text-[#a1a1aa] hover:text-white relative transition"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#ef4444] text-white text-[10px] font-bold flex items-center justify-center animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#161618] border border-[#26262a] rounded-xl shadow-2xl z-50 p-3 text-xs text-[#e4e4e7]">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#26262a]">
                    <span className="font-bold text-[#e4e4e7] flex items-center space-x-1.5">
                      <Bell className="w-4 h-4 text-[#3b82f6]" />
                      <span>Security Alerts</span>
                    </span>
                    <span className="text-[11px] text-[#a1a1aa]">{notifications.length} alerts</span>
                  </div>

                  <div className="max-h-64 overflow-y-auto space-y-2 pr-1">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-[#a1a1aa] flex flex-col items-center">
                        <CheckCircle2 className="w-6 h-6 text-[#22c55e] mb-1" />
                        No threat alerts in queue.
                      </div>
                    ) : (
                      notifications.map(n => (
                        <div
                          key={n.id}
                          onClick={() => {
                            setShowNotifications(false);
                            onNavigate('threat-detail');
                          }}
                          className="p-2.5 rounded-lg bg-[#0a0a0b] border border-[#26262a] hover:border-[#3b82f6] cursor-pointer transition"
                        >
                          <div className="flex items-center justify-between font-semibold text-[#ef4444] mb-0.5">
                            <span>🚨 {n.threatType} ({n.severity})</span>
                            <span className="text-[10px] text-[#a1a1aa]">{new Date(n.timestamp).toLocaleTimeString()}</span>
                          </div>
                          <div className="font-medium text-[#e4e4e7] truncate">{n.subject}</div>
                          <div className="text-[11px] text-[#a1a1aa] truncate">From: {n.senderEmail}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Avatar */}
            <div className="flex items-center space-x-2 pl-2 border-l border-[#26262a]">
              <div className="w-8 h-8 rounded-full bg-[#3b82f6]/20 border border-[#3b82f6]/40 text-[#3b82f6] font-bold flex items-center justify-center text-xs">
                {user?.name ? user.name[0] : 'U'}
              </div>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};
