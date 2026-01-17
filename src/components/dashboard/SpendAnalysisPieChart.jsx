import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { formatCurrency } from '../../utils/formatters';

const COLORS = {
  emisAndLoans: '#2563eb',
  essentialLiving: '#10b981',
  businessExpenses: '#f59e0b',
  discretionary: '#7c3aed',
  unexplainedTransfers: '#ef4444'
};

const LABELS = {
  emisAndLoans: 'EMIs & Loans',
  essentialLiving: 'Essential Living (rent, utilities, fuel)',
  businessExpenses: 'Business / Professional Expenses',
  discretionary: 'Discretionary (shopping, travel, dining)',
  unexplainedTransfers: 'Unexplained Transfers / Wallets'
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="bg-white p-2 rounded-lg shadow-lg border border-gray-200 text-xs">
        <p className="font-semibold">{data.name}</p>
        <p className="text-gray-600">{data.value}%</p>
      </div>
    );
  }
  return null;
};

export const SpendAnalysisPieChart = ({ spendBreakdown, avgMonthlyDebits }) => {
  if (!spendBreakdown) return null;

  const data = Object.entries(spendBreakdown).map(([key, value]) => ({
    name: LABELS[key] || key,
    value: value,
    color: COLORS[key] || '#6b7280'
  }));

  return (
    <div>
      <h4 className="text-xs font-semibold text-gray-900 mt-3 mb-2">
        Spend Analysis (Last 6 Months)
      </h4>
      <div className="flex gap-4 items-center flex-wrap">
        <div className="relative w-36 h-36">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={65}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-[10px] text-gray-500 p-2">
              Total Monthly<br />Avg Spend<br />
              <strong className="text-gray-700 text-xs">{formatCurrency(avgMonthlyDebits)}</strong>
            </div>
          </div>
        </div>

        <div className="flex-1 text-xs min-w-[200px]">
          {data.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center mb-1">
              <span className="flex items-center gap-1.5 text-gray-500">
                <span
                  className="w-2.5 h-2.5 rounded"
                  style={{ backgroundColor: item.color }}
                ></span>
                {item.name}
              </span>
              <span className="font-medium text-gray-700">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
