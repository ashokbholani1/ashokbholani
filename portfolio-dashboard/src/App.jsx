import { RefreshCw } from 'lucide-react';
import { usePortfolio } from './hooks/usePortfolio';
import SummaryCards from './components/SummaryCards';
import HoldingsTable from './components/HoldingsTable';
import AddHoldingForm from './components/AddHoldingForm';
import Charts from './components/Charts';
import SettingsPanel from './components/SettingsPanel';

export default function App() {
  const {
    holdings, summary, loading, lastUpdated, priceHistory,
    settings, addHolding, removeHolding, refreshPrices, updateSettings,
  } = usePortfolio();

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-700/60 bg-slate-800/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              P
            </div>
            <div>
              <h1 className="text-white font-semibold text-lg leading-none">Portfolio Tracker</h1>
              {lastUpdated && (
                <p className="text-slate-500 text-xs mt-0.5">
                  Updated {lastUpdated.toLocaleTimeString()}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={refreshPrices}
              disabled={loading}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-slate-700 disabled:opacity-50"
              title="Refresh prices"
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
              <span className="text-sm hidden sm:inline">{loading ? 'Refreshing…' : 'Refresh'}</span>
            </button>
            <SettingsPanel settings={settings} onUpdate={updateSettings} />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* API key reminder when no key set and stock/ETF holdings exist */}
        {!settings.finnhubKey && holdings.some(h => h.type === 'stock' || h.type === 'etf') && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 text-sm text-amber-300">
            <strong>Tip:</strong> Add a free Finnhub API key in Settings to enable live prices for stocks &amp; ETFs.
            Crypto prices work without a key.
          </div>
        )}

        {/* Summary Cards */}
        <SummaryCards summary={summary} />

        {/* Add Holding */}
        <AddHoldingForm onAdd={addHolding} />

        {/* Charts */}
        {holdings.length > 0 && (
          <Charts holdings={holdings} priceHistory={priceHistory} />
        )}

        {/* Holdings Table */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-slate-300 font-semibold">
              Holdings
              <span className="ml-2 text-slate-500 text-sm font-normal">({holdings.length})</span>
            </h2>
          </div>
          <HoldingsTable holdings={holdings} onRemove={removeHolding} />
        </div>
      </main>
    </div>
  );
}
