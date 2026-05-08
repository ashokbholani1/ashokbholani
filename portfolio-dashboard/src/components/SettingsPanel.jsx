import { useState } from 'react';
import { Settings, X, Eye, EyeOff } from 'lucide-react';

export default function SettingsPanel({ settings, onUpdate }) {
  const [open, setOpen] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [key, setKey] = useState(settings.finnhubKey);

  function save() {
    onUpdate({ finnhubKey: key });
    setOpen(false);
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-slate-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-slate-700"
        title="Settings"
      >
        <Settings size={18} />
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-slate-700">
              <h2 className="text-white font-semibold">Settings</h2>
              <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white">
                <X size={18} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-slate-300 text-sm font-medium block mb-1">
                  Finnhub API Key
                  <span className="text-slate-500 font-normal ml-1">(for stocks &amp; ETFs)</span>
                </label>
                <p className="text-slate-500 text-xs mb-2">
                  Free key at{' '}
                  <span className="text-indigo-400">finnhub.io</span> — 60 calls/min on free tier.
                  Crypto prices (CoinGecko) work without a key.
                </p>
                <div className="relative">
                  <input
                    type={showKey ? 'text' : 'password'}
                    value={key}
                    onChange={e => setKey(e.target.value)}
                    placeholder="Enter your Finnhub API key"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 pr-10 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showKey ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
            </div>
            <div className="flex gap-2 p-5 border-t border-slate-700">
              <button
                onClick={save}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg font-medium text-sm transition-colors"
              >
                Save
              </button>
              <button
                onClick={() => setOpen(false)}
                className="bg-slate-700 hover:bg-slate-600 text-slate-300 px-5 py-2 rounded-lg font-medium text-sm transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
