import React, { useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  ShieldAlert,
  Cpu,
  Sparkles,
  Link,
  FileWarning,
  CheckCircle,
  XCircle,
  Clock,
  Send,
  AlertTriangle,
  Mail,
  User,
  ExternalLink,
  MessageSquareCode
} from 'lucide-react';
import { ThreatAnalysis } from '../types';
import { ThreatSeverityBadge } from '../components/ThreatSeverityBadge';
import { ThreatCategoryBadge } from '../components/ThreatCategoryBadge';

interface Props {
  threat: ThreatAnalysis | null;
  onBack: () => void;
  onApprove: (threatId: string) => Promise<void>;
  onReject: (threatId: string) => Promise<void>;
  onSubmitFeedback: (threatId: string, label: string, notes: string) => Promise<void>;
}

export const ThreatDetailPage: React.FC<Props> = ({
  threat,
  onBack,
  onApprove,
  onReject,
  onSubmitFeedback
}) => {
  const [feedbackLabel, setFeedbackLabel] = useState<string>('SAFE');
  const [feedbackNotes, setFeedbackNotes] = useState<string>('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<boolean>(false);
  const [isProcessingAction, setIsProcessingAction] = useState<boolean>(false);

  if (!threat) {
    return (
      <div className="p-12 text-center text-slate-400 bg-slate-950 border border-slate-800 rounded-2xl">
        <ShieldAlert className="w-8 h-8 mx-auto text-slate-600 mb-2" />
        No threat record selected. Please select a threat from the dashboard.
      </div>
    );
  }

  const handleApproveAction = async () => {
    setIsProcessingAction(true);
    await onApprove(threat.id);
    setIsProcessingAction(false);
  };

  const handleRejectAction = async () => {
    setIsProcessingAction(true);
    await onReject(threat.id);
    setIsProcessingAction(false);
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmitFeedback(threat.id, feedbackLabel, feedbackNotes);
    setFeedbackSubmitted(true);
  };

  return (
    <div className="space-y-6 text-[#e4e4e7] pb-12">
      
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between pb-3 border-b border-[#26262a]">
        <button
          onClick={onBack}
          className="px-3 py-1.5 rounded-lg bg-[#161618] border border-[#26262a] hover:bg-[#26262a] text-xs text-[#e4e4e7] font-semibold flex items-center space-x-2 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center space-x-2 text-xs">
          <span className="text-[#a1a1aa]">Incident ID:</span>
          <span className="font-mono text-[#3b82f6] font-bold">{threat.id}</span>
        </div>
      </div>

      {/* Main Threat Hero Banner */}
      <div className="p-6 bg-[#161618] border border-[#26262a] rounded-xl space-y-4">
        
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#26262a] pb-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <ThreatSeverityBadge severity={threat.riskScore.severity} />
              <ThreatCategoryBadge threatType={threat.primaryThreat} />
              {threat.isDemo && (
                <span className="px-2 py-0.5 rounded bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/30 text-[10px] font-bold">
                  DEMO ANALYSIS
                </span>
              )}
            </div>
            <h1 className="text-xl font-bold text-[#e4e4e7] mt-1">{threat.email.subject}</h1>
          </div>

          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 rounded-full border-4 border-[#ef4444] flex flex-col items-center justify-center font-extrabold text-xl text-white">
              <span>{threat.riskScore.overallScore}</span>
              <span className="text-[9px] uppercase tracking-wider text-[#a1a1aa] font-medium">Score</span>
            </div>
          </div>
        </div>

        {/* Email Headers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs bg-[#0a0a0b] p-4 rounded-lg border border-[#26262a]">
          <div>
            <span className="text-[#a1a1aa] block text-[10px] uppercase font-bold">Sender</span>
            <span className="text-[#e4e4e7] font-semibold">{threat.email.sender.name}</span>
            <div className="text-[#a1a1aa] text-[11px] font-mono">{threat.email.sender.email}</div>
          </div>

          <div>
            <span className="text-[#a1a1aa] block text-[10px] uppercase font-bold">Recipients</span>
            <span className="text-[#e4e4e7] font-mono">{threat.email.recipients.join(', ')}</span>
          </div>

          <div>
            <span className="text-[#a1a1aa] block text-[10px] uppercase font-bold">Received At</span>
            <span className="text-[#e4e4e7] font-mono flex items-center space-x-1 mt-0.5">
              <Clock className="w-3.5 h-3.5 text-[#a1a1aa]" />
              <span>{new Date(threat.email.receivedAt).toLocaleString()}</span>
            </span>
          </div>
        </div>

      </div>

      {/* Recommended Action & Human Approval Panel (HUMAN-IN-THE-LOOP) */}
      <div className="p-6 bg-[#161618] border border-[#26262a] rounded-xl space-y-4">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-[#3b82f6]" />
          <h2 className="text-sm font-semibold text-[#e4e4e7] uppercase tracking-wider">Threat Intelligence Action</h2>
        </div>

        <div className="p-4 bg-[#0a0a0b] border border-[#26262a] rounded-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#3b82f6]">RECOMMENDED ACTION:</span>
            <span className="text-xs font-bold text-[#e4e4e7]">{threat.recommendation.title}</span>
          </div>
          <p className="text-xs text-[#a1a1aa] leading-relaxed">
            {threat.recommendation.explanation}
          </p>

          {threat.status !== 'PENDING_REVIEW' && (
            <div className="mt-2 p-2.5 bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-lg text-xs text-[#22c55e] font-semibold flex items-center space-x-2">
              <CheckCircle className="w-4 h-4" />
              <span>Status: {threat.userActionTaken || threat.status}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 pt-1">
          <button
            onClick={handleApproveAction}
            disabled={isProcessingAction || threat.status === 'APPROVED'}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition flex items-center space-x-2 ${
              threat.status === 'APPROVED'
                ? 'bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/30 cursor-not-allowed'
                : 'bg-[#3b82f6] hover:bg-blue-600 text-white'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>MOVE TO SPAM / QUARANTINE</span>
          </button>

          <button
            onClick={handleRejectAction}
            disabled={isProcessingAction || threat.status === 'REJECTED'}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition flex items-center space-x-2 ${
              threat.status === 'REJECTED'
                ? 'bg-[#161618] text-[#a1a1aa] border border-[#26262a] cursor-not-allowed'
                : 'bg-transparent border border-[#26262a] hover:bg-[#26262a] text-[#e4e4e7]'
            }`}
          >
            <XCircle className="w-4 h-4 text-[#a1a1aa]" />
            <span>MARK SAFE</span>
          </button>
        </div>
      </div>

      {/* GenAI Gemini Explanation Card */}
      <div className="p-6 bg-[#161618] border border-[#26262a] rounded-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#3b82f6]" />
            <h2 className="text-sm font-semibold text-[#e4e4e7] uppercase tracking-wider">GenAI Explanation</h2>
          </div>
          <span className="text-[10px] text-[#3b82f6] font-semibold bg-[#3b82f6]/10 px-2 py-0.5 rounded border border-[#3b82f6]/30">
            {threat.aiExplanation.generatedByGemini ? 'Gemini 3.6 Flash Active' : 'Rule Engine Fallback'}
          </span>
        </div>

        <div className="explanation-box font-medium text-xs leading-relaxed text-[#e4e4e7]">
          <strong>GenAI Analysis:</strong> {threat.aiExplanation.summary}
        </div>

        <div className="p-4 bg-[#0a0a0b] border border-[#26262a] rounded-lg space-y-2 text-xs">
          <span className="text-[11px] font-semibold text-[#a1a1aa] block uppercase tracking-wider">Identified Risk Factors:</span>
          <ul className="list-disc list-inside space-y-1 text-[#a1a1aa]">
            {threat.aiExplanation.reasons.map((reason, idx) => (
              <li key={idx}>{reason}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Multi-Agent Telemetry Breakdown (5 Specialized Agents) */}
      <div className="p-6 bg-[#161618] border border-[#26262a] rounded-xl space-y-4">
        <div className="flex items-center space-x-2">
          <Cpu className="w-5 h-5 text-[#3b82f6]" />
          <h2 className="text-sm font-semibold text-[#e4e4e7] uppercase tracking-wider">Multi-Agent Evidence</h2>
        </div>

        <div className="space-y-2 text-xs">
          
          {/* Agent 1: Sender */}
          <div className="flex items-center justify-between p-3 bg-white/[0.03] border border-[#26262a] rounded-lg">
            <span className="flex items-center space-x-2">
              <User className="w-4 h-4 text-[#3b82f6]" />
              <span className="font-medium text-[#e4e4e7]">Sender Analysis Agent</span>
            </span>
            <span className={`font-semibold ${threat.multiAgentAnalysis.senderAgent.indicators.length > 0 ? 'text-[#ef4444]' : 'text-[#22c55e]'}`}>
              {threat.multiAgentAnalysis.senderAgent.indicators.length > 0 ? 'Flagged' : 'Clean'}
            </span>
          </div>

          {/* Agent 2: Content */}
          <div className="flex items-center justify-between p-3 bg-white/[0.03] border border-[#26262a] rounded-lg">
            <span className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-[#3b82f6]" />
              <span className="font-medium text-[#e4e4e7]">Content Agent (NLP)</span>
            </span>
            <span className={`font-semibold ${threat.multiAgentAnalysis.contentAgent.urgencyScore > 50 ? 'text-[#ef4444]' : 'text-[#22c55e]'}`}>
              {threat.multiAgentAnalysis.contentAgent.urgencyScore > 50 ? 'Suspicious' : 'Safe'}
            </span>
          </div>

          {/* Agent 3: URL */}
          <div className="flex items-center justify-between p-3 bg-white/[0.03] border border-[#26262a] rounded-lg">
            <span className="flex items-center space-x-2">
              <Link className="w-4 h-4 text-[#3b82f6]" />
              <span className="font-medium text-[#e4e4e7]">URL Scanner Agent</span>
            </span>
            <span className={`font-semibold ${threat.multiAgentAnalysis.urlAgent.indicators.length > 0 ? 'text-[#ef4444]' : 'text-[#22c55e]'}`}>
              {threat.multiAgentAnalysis.urlAgent.indicators.length > 0 ? 'Blacklisted' : 'Safe'}
            </span>
          </div>

          {/* Agent 4: Attachment */}
          <div className="flex items-center justify-between p-3 bg-white/[0.03] border border-[#26262a] rounded-lg">
            <span className="flex items-center space-x-2">
              <FileWarning className="w-4 h-4 text-[#3b82f6]" />
              <span className="font-medium text-[#e4e4e7]">Attachment Agent</span>
            </span>
            <span className={`font-semibold ${threat.multiAgentAnalysis.attachmentAgent.indicators.length > 0 ? 'text-[#ef4444]' : 'text-[#22c55e]'}`}>
              {threat.multiAgentAnalysis.attachmentAgent.indicators.length > 0 ? 'Malicious' : 'Clean'}
            </span>
          </div>

          {/* Agent 5: Scam / Fraud */}
          <div className="flex items-center justify-between p-3 bg-white/[0.03] border border-[#26262a] rounded-lg">
            <span className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-[#3b82f6]" />
              <span className="font-medium text-[#e4e4e7]">Scam / Fraud Agent</span>
            </span>
            <span className={`font-semibold ${threat.multiAgentAnalysis.scamAgent.scamProbability > 0.4 ? 'text-[#f97316]' : 'text-[#22c55e]'}`}>
              {threat.multiAgentAnalysis.scamAgent.scamProbability > 0.4 ? 'Potential Fraud' : 'Low Risk'}
            </span>
          </div>

        </div>
      </div>

      {/* Full Email Body Preview */}
      <div className="p-6 bg-[#161618] border border-[#26262a] rounded-xl space-y-3">
        <h2 className="text-xs font-semibold text-[#a1a1aa] uppercase tracking-wider">Normalized Email Content Preview</h2>
        <div className="p-4 bg-[#0a0a0b] border border-[#26262a] rounded-lg font-mono text-xs text-[#e4e4e7] whitespace-pre-wrap leading-relaxed">
          {threat.email.bodyText}
        </div>
      </div>

      {/* Feedback Submission Section */}
      <div className="p-6 bg-[#161618] border border-[#26262a] rounded-xl space-y-4">
        <div className="flex items-center space-x-2">
          <MessageSquareCode className="w-5 h-5 text-[#3b82f6]" />
          <h2 className="text-sm font-semibold text-[#e4e4e7] uppercase tracking-wider">Submit Human Feedback</h2>
        </div>

        {feedbackSubmitted ? (
          <div className="p-4 bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-lg text-xs text-[#22c55e] font-semibold flex items-center space-x-2">
            <CheckCircle className="w-4 h-4" />
            <span>Thank you! Your feedback was recorded and queued for the model learning pipeline.</span>
          </div>
        ) : (
          <form onSubmit={handleFeedbackSubmit} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-[#a1a1aa] mb-1 font-semibold">Assign Correct Category Label:</label>
                <select
                  value={feedbackLabel}
                  onChange={e => setFeedbackLabel(e.target.value)}
                  className="w-full bg-[#0a0a0b] border border-[#26262a] rounded-lg p-2 text-[#e4e4e7] focus:outline-none focus:border-[#3b82f6]"
                >
                  <option value="SAFE">SAFE (False Alarm)</option>
                  <option value="PHISHING">PHISHING</option>
                  <option value="SPAM">SPAM</option>
                  <option value="SCAM">SCAM / FRAUD</option>
                  <option value="MALICIOUS_URL">MALICIOUS URL</option>
                </select>
              </div>

              <div>
                <label className="block text-[#a1a1aa] mb-1 font-semibold">Feedback Notes / Observations:</label>
                <input
                  type="text"
                  placeholder="e.g. Sender domain is an authorized contractor..."
                  value={feedbackNotes}
                  onChange={e => setFeedbackNotes(e.target.value)}
                  className="w-full bg-[#0a0a0b] border border-[#26262a] rounded-lg p-2 text-[#e4e4e7] focus:outline-none focus:border-[#3b82f6]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-[#3b82f6] hover:bg-blue-600 text-white font-semibold text-xs transition flex items-center space-x-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Submit Feedback to Learning Dataset</span>
            </button>
          </form>
        )}
      </div>

    </div>
  );
};
