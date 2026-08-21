import React, { useState } from 'react';
import { Link2, Mail, ShieldCheck, CheckCircle2, RefreshCw, Unlink, Lock, AlertTriangle, FileText, ExternalLink, Cpu } from 'lucide-react';
import { GmailAccountState, ThreatAnalysis } from '../types';

interface Props {
  account: GmailAccountState | null;
  onConnect: () => Promise<void>;
  onDisconnect: () => Promise<void>;
  onAnalyzeRecent?: () => Promise<{ success: boolean; count?: number; threats?: ThreatAnalysis[]; error?: string }>;
}

export const ConnectedAccountsPage: React.FC<Props> = ({ account, onConnect, onDisconnect, onAnalyzeRecent }) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeStep, setAnalyzeStep] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<{ count?: number; message?: string; error?: string } | null>(null);

  const handleConnectClick = async () => {
    setIsConnecting(true);
    setAnalysisResult(null);
    try {
      await onConnect();
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnectClick = async () => {
    setIsConnecting(true);
    setAnalysisResult(null);
    try {
      await onDisconnect();
    } finally {
      setIsConnecting(false);
    }
  };

  const handleAnalyzeClick = async () => {
    if (!onAnalyzeRecent) return;
    setIsAnalyzing(true);
    setAnalysisResult(null);
    setAnalyzeStep('Connecting to Gmail API & fetching recent 5 messages...');

    try {
      setTimeout(() => {
        setAnalyzeStep('Running emails through 5-Agent Security Orchestrator (Content, Sender, URL, Attachment, Scam)...');
      }, 1200);

      const result = await onAnalyzeRecent();

      if (result.error) {
        setAnalysisResult({ error: result.error });
      } else {
        setAnalysisResult({
          count: result.count || 0,
          message: `Successfully retrieved and security-analyzed ${result.count || 0} recent Gmail messages.`
        });
      }
    } catch (err: any) {
      setAnalysisResult({ error: err.message || 'Failed to analyze recent emails.' });
    } finally {
      setIsAnalyzing(false);
      setAnalyzeStep('');
    }
  };

  return (
    <div className="space-y-6 text-slate-200">
      
      {/* Header */}
      <div className="pb-2 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2">
            <Link2 className="w-6 h-6 text-cyan-400" />
            <span>Connected Gmail Accounts</span>
          </h1>
          <p className="text-xs text-slate-400">Manage Google OAuth 2.0 authorization, real email retrieval, and security scanning</p>
        </div>

        {/* Mode Indicator */}
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400">Current Mode:</span>
          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
            account?.isConnected
              ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700'
              : 'bg-amber-950/80 text-amber-300 border-amber-700'
          }`}>
            {account?.isConnected ? 'REAL GMAIL MODE ACTIVE' : 'DEMO MODE (NOT CONNECTED)'}
          </span>
        </div>
      </div>

      {/* Main Account Status Card */}
      <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-6">
        
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="flex items-center space-x-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl border ${
              account?.isConnected
                ? 'bg-red-950/80 border-red-700/60 text-red-400'
                : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}>
              M
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-lg font-bold text-white">{account?.email || 'No Account Connected'}</h2>
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  account?.isConnected
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                    : 'bg-slate-900 text-slate-400 border border-slate-700'
                }`}>
                  {account?.isConnected ? 'GMAIL PROTECTION ACTIVE' : 'DISCONNECTED'}
                </span>
              </div>
              <p className="text-xs text-slate-400">Google OAuth 2.0 Server-Side Integration</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {account?.isConnected ? (
              <>
                <button
                  onClick={handleAnalyzeClick}
                  disabled={isAnalyzing || isConnecting}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:brightness-110 text-white font-bold text-xs shadow-lg transition flex items-center space-x-2 disabled:opacity-50"
                >
                  {isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Cpu className="w-4 h-4" />}
                  <span>Analyze Recent Emails</span>
                </button>

                <button
                  onClick={handleDisconnectClick}
                  disabled={isConnecting || isAnalyzing}
                  className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-rose-600 text-rose-400 font-bold text-xs transition flex items-center space-x-2 disabled:opacity-50"
                >
                  <Unlink className="w-4 h-4" />
                  <span>Disconnect Gmail</span>
                </button>
              </>
            ) : (
              <button
                onClick={handleConnectClick}
                disabled={isConnecting}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold text-xs shadow-xl hover:brightness-110 transition flex items-center space-x-2 disabled:opacity-50"
              >
                {isConnecting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
                <span>Authorize & Connect Gmail</span>
              </button>
            )}
          </div>
        </div>

        {/* Status messages / progress indicator */}
        {isAnalyzing && (
          <div className="p-4 bg-cyan-950/40 border border-cyan-800/80 rounded-xl text-xs space-y-2 animate-pulse">
            <div className="flex items-center space-x-2 text-cyan-300 font-bold">
              <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
              <span>Gmail API Threat Pipeline Executing...</span>
            </div>
            <p className="text-slate-300 text-[11px] font-mono">{analyzeStep}</p>
          </div>
        )}

        {analysisResult && (
          <div className={`p-4 rounded-xl text-xs border ${
            analysisResult.error
              ? 'bg-rose-950/40 border-rose-800 text-rose-300'
              : 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
          }`}>
            <div className="font-bold flex items-center space-x-2">
              {analysisResult.error ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
              <span>{analysisResult.error ? 'Analysis Error' : 'Analysis Complete'}</span>
            </div>
            <p className="mt-1 text-[11px] opacity-90">{analysisResult.error || analysisResult.message}</p>
          </div>
        )}

        {/* Account Details */}
        {account?.isConnected && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl space-y-1">
              <span className="text-slate-500 text-[10px] uppercase font-bold">Connected Timestamp</span>
              <div className="font-mono text-slate-200">{new Date(account.connectedAt || Date.now()).toLocaleString()}</div>
            </div>

            <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl space-y-1">
              <span className="text-slate-500 text-[10px] uppercase font-bold">Emails Monitored</span>
              <div className="font-extrabold text-cyan-400 text-lg">{account.totalEmailsMonitored}</div>
            </div>

            <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl space-y-1">
              <span className="text-slate-500 text-[10px] uppercase font-bold">Threats Detected</span>
              <div className="font-extrabold text-rose-400 text-lg">{account.threatsDetected}</div>
            </div>
          </div>
        )}

        {/* Authorized Scopes */}
        <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl space-y-3 text-xs">
          <span className="font-bold text-slate-200 uppercase text-[10px] tracking-wider block">Minimum OAuth Scopes Requested</span>
          
          <div className="space-y-2 text-slate-300">
            <div className="flex items-center space-x-2 text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>https://www.googleapis.com/auth/gmail.readonly — Read incoming email metadata & body for security analysis</span>
            </div>
            <div className="flex items-center space-x-2 text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>https://www.googleapis.com/auth/gmail.modify — Apply threat labels and move threats to Spam upon user approval</span>
            </div>
          </div>
        </div>

        {/* Setup Documentation Notice */}
        <div className="p-4 bg-slate-900/90 border border-slate-800 rounded-xl text-xs space-y-2">
          <div className="font-bold text-slate-200 flex items-center justify-between">
            <span className="flex items-center space-x-1.5 text-cyan-400">
              <FileText className="w-4 h-4" />
              <span>Google Cloud OAuth Setup Guide</span>
            </span>
            <span className="text-[10px] font-mono text-slate-500">docs/GOOGLE_GMAIL_SETUP.md</span>
          </div>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            To connect a real Gmail account, add your <code className="text-cyan-300">GOOGLE_CLIENT_ID</code> and <code className="text-cyan-300">GOOGLE_CLIENT_SECRET</code> credentials to the environment configuration. Step-by-step instructions are saved in <code className="text-slate-300">docs/GOOGLE_GMAIL_SETUP.md</code>.
          </p>
        </div>

        {/* Security & Privacy Rules Notice */}
        <div className="p-4 bg-cyan-950/40 border border-cyan-800/60 rounded-xl text-xs text-slate-300 space-y-2">
          <div className="font-bold text-cyan-300 flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4" />
            <span>Privacy & Server-Side Token Safety Guarantee</span>
          </div>
          <ul className="text-[11px] text-slate-400 space-y-1 list-disc list-inside leading-relaxed">
            <li><strong>No Passwords Requested:</strong> MailGuard AI never requests or handles your Gmail password.</li>
            <li><strong>Server-Side Tokens:</strong> Access tokens and refresh tokens are stored exclusively on the secure server. No tokens are exposed to frontend browser scripts.</li>
            <li><strong>User-Initiated Processing:</strong> MailGuard AI fetches emails only for threat detection and never stores unanalyzed email bodies long-term.</li>
            <li><strong>Immediate Revocation:</strong> Clicking "Disconnect Gmail" clears stored tokens and revokes session authorization instantly.</li>
          </ul>
        </div>

      </div>

    </div>
  );
};
