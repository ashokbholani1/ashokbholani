import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
} from 'recharts';

const COLORS = [
  '#6366f1', '#8b5cf6', '#ec4899', '#f59e0b',
  '#10b981', '#3b82f6', '#ef4444', '#14b8a6',
];

function CustomTooltipPie({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value, percent } = payload[0];
  return (
    <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 text-sm shadow-lg">
      <p className="text-white font-semibold">{name}</p>
      <p className="text-slate-300">${value.toLocaleString('en-US', { maximumFractionDigits: 2 })}</p>
      <p className="text-slate-400">{(percent * 100).toFixed(1)}%</p>
    </div>
  );
}

function CustomTooltipArea({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 text-sm shadow-lg">
      <p className="text-slate-400 mb-1">{label}</p>
      <p className="text-indigo-400 font-semibold">
        ${payload[0].value.toLocaleString('en-US', { maximumFractionDigits: 2 })}
      </p>
    </div>
  );
}

export default function Charts({ holdings, priceHistory }) {
  const pieData = holdings
    .filter(h => h.value > 0)
    .map(h => ({ name: h.symbol.toUpperCase(), value: +h.value.toFixed(2) }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Allocation Pie */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-5">
        <h3 className="text-slate-300 font-semibold mb-4">Allocation</h3>
        {pieData.length === 0 ? (
          <div className="h-52 flex items-center justify-center text-slate-500 text-sm">
            No data
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="55%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltipPie />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-1.5 overflow-auto max-h-52">
              {pieData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-2 text-xs">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ background: COLORS[i % COLORS.length] }}
                  />
                  <span className="text-slate-300 flex-1 truncate">{d.name}</span>
                  <span className="text-slate-400">${d.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Portfolio value over time */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 p-5">
        <h3 className="text-slate-300 font-semibold mb-4">Portfolio Value Over Time</h3>
        {priceHistory.length < 2 ? (
          <div className="h-52 flex items-center justify-center text-slate-500 text-sm">
            Collecting data — check back after the next auto-refresh
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={priceHistory} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 11 }} tickLine={false} />
              <YAxis
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltipArea />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#6366f1"
                strokeWidth={2}
                fill="url(#colorVal)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
