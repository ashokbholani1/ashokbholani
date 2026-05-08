import { TrendingUp, TrendingDown, DollarSign, BarChart2, Percent } from 'lucide-react';

function fmt(n) {
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function Card({ title, value, sub, icon: Icon, positive }) {
  const color =
    positive === undefined ? 'text-blue-400' : positive ? 'text-emerald-400' : 'text-red-400';
  return (
    <div className="bg-slate-800 rounded-xl p-5 flex items-start gap-4 border border-slate-700">
      <div className={`p-2 rounded-lg bg-slate-700 ${color}`}>
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <p className="text-slate-400 text-sm mb-1">{title}</p>
        <p className={`text-xl font-semibold ${color}`}>{value}</p>
        {sub && <p className="text-slate-500 text-xs mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export default function SummaryCards({ summary }) {
  const { totalInvested, totalValue, totalPnl, totalPnlPct } = summary;
  const isPositive = totalPnl >= 0;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Card
        title="Total Invested"
        value={`$${fmt(totalInvested)}`}
        icon={DollarSign}
      />
      <Card
        title="Current Value"
        value={`$${fmt(totalValue)}`}
        icon={BarChart2}
        positive={isPositive}
      />
      <Card
        title="Total P&L"
        value={`${isPositive ? '+' : ''}$${fmt(totalPnl)}`}
        icon={isPositive ? TrendingUp : TrendingDown}
        positive={isPositive}
      />
      <Card
        title="Overall Return"
        value={`${isPositive ? '+' : ''}${fmt(totalPnlPct)}%`}
        icon={Percent}
        positive={isPositive}
      />
    </div>
  );
}
