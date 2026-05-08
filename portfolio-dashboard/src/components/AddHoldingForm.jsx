import { useState } from 'react';
import { PlusCircle, X } from 'lucide-react';

const EMPTY = { symbol: '', name: '', type: 'stock', quantity: '', buyPrice: '', currentPrice: '' };

export default function AddHoldingForm({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.symbol) return setError('Symbol is required');
    if (!form.quantity || +form.quantity <= 0) return setError('Enter a valid quantity');
    if (!form.buyPrice || +form.buyPrice <= 0) return setError('Enter a valid buy price');

    onAdd({
      symbol: form.symbol.toUpperCase(),
      name: form.name,
      type: form.type,
      quantity: +form.quantity,
      buyPrice: +form.buyPrice,
      currentPrice: form.currentPrice ? +form.currentPrice : +form.buyPrice,
    });
    setForm(EMPTY);
    setOpen(false);
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-colors text-sm"
      >
        <PlusCircle size={16} />
        Add Holding
      </button>
    );
  }

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-semibold">Add New Holding</h3>
        <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white">
          <X size={18} />
        </button>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div>
            <label className="text-slate-400 text-xs block mb-1">Symbol *</label>
            <input
              name="symbol"
              value={form.symbol}
              onChange={handleChange}
              placeholder="BTC, AAPL, SPY..."
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500 uppercase"
            />
          </div>
          <div>
            <label className="text-slate-400 text-xs block mb-1">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Optional label"
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="text-slate-400 text-xs block mb-1">Type *</label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
            >
              <option value="stock">Stock</option>
              <option value="crypto">Crypto</option>
              <option value="etf">ETF / Mutual Fund</option>
              <option value="manual">Manual</option>
            </select>
          </div>
          <div>
            <label className="text-slate-400 text-xs block mb-1">Quantity *</label>
            <input
              name="quantity"
              type="number"
              min="0"
              step="any"
              value={form.quantity}
              onChange={handleChange}
              placeholder="0"
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="text-slate-400 text-xs block mb-1">Buy Price (USD) *</label>
            <input
              name="buyPrice"
              type="number"
              min="0"
              step="any"
              value={form.buyPrice}
              onChange={handleChange}
              placeholder="0.00"
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="text-slate-400 text-xs block mb-1">
              Current Price
              {form.type !== 'manual' && (
                <span className="text-indigo-400 ml-1">(auto-fetched)</span>
              )}
            </label>
            <input
              name="currentPrice"
              type="number"
              min="0"
              step="any"
              value={form.currentPrice}
              onChange={handleChange}
              placeholder={form.type === 'manual' ? '0.00' : 'Auto'}
              disabled={form.type !== 'manual'}
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed"
            />
          </div>
        </div>
        {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
        <div className="flex gap-2 mt-4">
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-lg font-medium text-sm transition-colors"
          >
            Add
          </button>
          <button
            type="button"
            onClick={() => { setForm(EMPTY); setOpen(false); }}
            className="bg-slate-700 hover:bg-slate-600 text-slate-300 px-5 py-2 rounded-lg font-medium text-sm transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
