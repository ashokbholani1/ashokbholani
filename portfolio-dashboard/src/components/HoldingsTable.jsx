import { Trash2 } from 'lucide-react';

const TYPE_BADGE = {
  stock: 'bg-blue-500/20 text-blue-300',
  crypto: 'bg-purple-500/20 text-purple-300',
  etf: 'bg-amber-500/20 text-amber-300',
  manual: 'bg-slate-500/20 text-slate-300',
};

function fmt(n) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function HoldingsTable({ holdings, onRemove }) {
  if (!holdings.length) {
    return (
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-10 text-center text-slate-500">
        No holdings yet. Add your first asset above.
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700 text-slate-400 text-xs uppercase tracking-wider">
              <th className="text-left p-4">Asset</th>
              <th className="text-right p-4">Qty</th>
              <th className="text-right p-4">Buy Price</th>
              <th className="text-right p-4">Current Price</th>
              <th className="text-right p-4">24h</th>
              <th className="text-right p-4">Invested</th>
              <th className="text-right p-4">Value</th>
              <th className="text-right p-4">P&L</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {holdings.map(h => {
              const isPos = h.pnl >= 0;
              const is24hPos = h.change24h >= 0;
              return (
                <tr
                  key={h.id}
                  className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{h.symbol.toUpperCase()}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${TYPE_BADGE[h.type] || TYPE_BADGE.manual}`}>
                        {h.type}
                      </span>
                    </div>
                    {h.name && <p className="text-slate-500 text-xs mt-0.5">{h.name}</p>}
                  </td>
                  <td className="p-4 text-right text-slate-300">{h.quantity}</td>
                  <td className="p-4 text-right text-slate-300">${fmt(h.buyPrice)}</td>
                  <td className="p-4 text-right text-white font-medium">${fmt(h.currentPrice)}</td>
                  <td className={`p-4 text-right font-medium ${is24hPos ? 'text-emerald-400' : 'text-red-400'}`}>
                    {is24hPos ? '+' : ''}{h.change24h.toFixed(2)}%
                  </td>
                  <td className="p-4 text-right text-slate-300">${fmt(h.invested)}</td>
                  <td className="p-4 text-right text-white font-medium">${fmt(h.value)}</td>
                  <td className={`p-4 text-right font-semibold ${isPos ? 'text-emerald-400' : 'text-red-400'}`}>
                    <div>{isPos ? '+' : ''}${fmt(h.pnl)}</div>
                    <div className="text-xs">{isPos ? '+' : ''}{h.pnlPct.toFixed(2)}%</div>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => onRemove(h.id)}
                      className="text-slate-500 hover:text-red-400 transition-colors p-1 rounded hover:bg-red-400/10"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
