import React, { useState } from 'react';
import { Settings, Volume2, VolumeX, Sliders, Shield, Bell, CheckCircle } from 'lucide-react';
import { SystemSettings } from '../types';

interface Props {
  settings: SystemSettings;
  onUpdateSettings: (newSettings: Partial<SystemSettings>) => Promise<void>;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const SettingsPage: React.FC<Props> = ({ settings, onUpdateSettings, soundEnabled, onToggleSound }) => {
  const [criticalThreshold, setCriticalThreshold] = useState(settings.riskThresholds.critical);
  const [highThreshold, setHighThreshold] = useState(settings.riskThresholds.high);
  const [retentionDays, setRetentionDays] = useState(settings.dataRetentionDays);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await onUpdateSettings({
      riskThresholds: {
        ...settings.riskThresholds,
        critical: criticalThreshold,
        high: highThreshold
      },
      dataRetentionDays: retentionDays
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 text-slate-200 max-w-4xl">
      
      {/* Header */}
      <div className="pb-2 border-b border-slate-800">
        <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2">
          <Settings className="w-6 h-6 text-cyan-400" />
          <span>System Settings & Preferences</span>
        </h1>
        <p className="text-xs text-slate-400">Configure alert audio, risk thresholds, and data retention policies</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Sound Settings */}
        <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Volume2 className="w-5 h-5 text-cyan-400" />
              <h2 className="font-bold text-white text-sm">Threat Alert Sound Controls</h2>
            </div>

            <button
              type="button"
              onClick={onToggleSound}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                soundEnabled
                  ? 'bg-cyan-950 text-cyan-300 border-cyan-700'
                  : 'bg-slate-900 text-slate-500 border-slate-800'
              }`}
            >
              {soundEnabled ? 'Audio Sound Enabled' : 'Audio Sound Muted'}
            </button>
          </div>

          <p className="text-xs text-slate-400">
            Plays a real-time Web Audio synthesizer alert when a HIGH or CRITICAL severity threat is processed.
          </p>
        </div>

        {/* Risk Score Thresholds */}
        <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-4 text-xs">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Sliders className="w-5 h-5 text-amber-400" />
            <h2 className="font-bold text-white text-sm">Risk Score Threshold Configuration</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">
                CRITICAL Threat Threshold (Score &gt;= {criticalThreshold}):
              </label>
              <input
                type="range"
                min="70"
                max="95"
                value={criticalThreshold}
                onChange={e => setCriticalThreshold(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">
                HIGH Threat Threshold (Score &gt;= {highThreshold}):
              </label>
              <input
                type="range"
                min="50"
                max="75"
                value={highThreshold}
                onChange={e => setHighThreshold(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Data Retention */}
        <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-4 text-xs">
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Shield className="w-5 h-5 text-indigo-400" />
            <h2 className="font-bold text-white text-sm">Data Retention Policy</h2>
          </div>

          <div>
            <label className="block text-slate-400 font-semibold mb-1">Audit Log Retention Period (Days):</label>
            <select
              value={retentionDays}
              onChange={e => setRetentionDays(Number(e.target.value))}
              className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value={14}>14 Days</option>
              <option value={30}>30 Days (Recommended)</option>
              <option value={60}>60 Days</option>
              <option value={90}>90 Days</option>
            </select>
          </div>
        </div>

        {savedSuccess && (
          <div className="p-3 bg-emerald-950 border border-emerald-700 rounded-xl text-xs text-emerald-300 font-bold flex items-center space-x-2">
            <CheckCircle className="w-4 h-4" />
            <span>Settings saved successfully!</span>
          </div>
        )}

        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-lg transition"
        >
          Save Configuration Changes
        </button>

      </form>

    </div>
  );
};
