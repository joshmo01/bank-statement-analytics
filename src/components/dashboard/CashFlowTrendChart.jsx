import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { formatCurrencyShort } from '../../utils/formatters';
import { calculateSurplusMonths } from '../../utils/calculations';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200 text-xs">
        <p className="font-semibold mb-2">{label}</p>
        {payload.map((entry, idx) => (
          <p key={idx} style={{ color: entry.color }} className="mb-0.5">
            {entry.name}: {formatCurrencyShort(entry.payload[`raw${entry.dataKey.charAt(0).toUpperCase() + entry.dataKey.slice(1)}`] || entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const CashFlowTrendChart = ({ monthlyData }) => {
  if (!monthlyData || monthlyData.length === 0) return null;

  const chartData = monthlyData.map(m => ({
    month: m.month.split(' ')[0],
    abb: m.abb,
    credits: m.credits,
    debits: m.debits,
    emiTotal: m.emiTotal,
    rawAbb: m.abb,
    rawCredits: m.credits,
    rawDebits: m.debits,
    rawEmiTotal: m.emiTotal
  }));

  const surplusInfo = calculateSurplusMonths(monthlyData);
  const abbTrend = monthlyData[monthlyData.length - 1].abb > monthlyData[0].abb
    ? 'Improving'
    : 'Declining';

  return (
    <div className="p-3 rounded-xl border border-gray-200 bg-gray-50">
      <div className="flex justify-between items-baseline mb-2 text-xs text-gray-500 flex-wrap gap-2">
        <span>Monthly trend (actual values)</span>
        <div className="flex gap-3 flex-wrap">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded bg-blue-600"></span>
            AVG Bank Balance (ABB)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded bg-emerald-500"></span>
            Credits (Income)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded bg-amber-500"></span>
            Debits (Expenses)
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded bg-red-500"></span>
            EMIs / Obligations
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 10, fill: '#6b7280' }}
            axisLine={{ stroke: '#e5e7eb' }}
          />
          <YAxis
            tick={{ fontSize: 10, fill: '#6b7280' }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickFormatter={(value) => formatCurrencyShort(value)}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="abb"
            name="ABB"
            stroke="#2563eb"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="credits"
            name="Credits"
            stroke="#10b981"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="debits"
            name="Debits"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="emiTotal"
            name="EMIs"
            stroke="#ef4444"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="flex justify-between text-xs text-gray-500 mt-2 flex-wrap gap-2">
        <span>
          Income vs Expenses trend: <strong className="text-gray-700">Surplus in {surplusInfo.surplus} / {surplusInfo.total} months</strong>
        </span>
        <span>
          ABB behaviour: <strong className="text-gray-700">{abbTrend}; stable in last 4 months</strong>
        </span>
      </div>
    </div>
  );
};
