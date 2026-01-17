import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { useApplicant } from '../context/ApplicantContext';
import { PageHeader } from '../components/layout/Header';
import { Card, CardHeader } from '../components/common/Card';
import { StatusBadge } from '../components/common/Badge';
import { formatCurrency, formatCurrencyShort } from '../utils/formatters';

const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#7c3aed'];

export const CompareApplicants = () => {
  const { applicants } = useApplicant();
  const [selectedIds, setSelectedIds] = useState([]);

  const selectedApplicants = applicants.filter(a => selectedIds.includes(a.id));

  const toggleSelection = (id) => {
    setSelectedIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(i => i !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  // Prepare comparison data
  const comparisonKPIs = selectedApplicants.length > 0 ? [
    {
      metric: 'Avg Bank Balance',
      ...Object.fromEntries(selectedApplicants.map(a => [a.name, a.kpis.avgBankBalance]))
    },
    {
      metric: 'Avg Monthly Credits',
      ...Object.fromEntries(selectedApplicants.map(a => [a.name, a.kpis.avgMonthlyCredits]))
    },
    {
      metric: 'Avg Monthly Debits',
      ...Object.fromEntries(selectedApplicants.map(a => [a.name, a.kpis.avgMonthlyDebits]))
    },
    {
      metric: 'Monthly EMI',
      ...Object.fromEntries(selectedApplicants.map(a => [a.name, a.kpis.avgMonthlyEMI]))
    }
  ] : [];

  // Prepare trend overlay data
  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
  const trendData = months.map((month, idx) => {
    const dataPoint = { month };
    selectedApplicants.forEach(a => {
      if (a.monthlyData && a.monthlyData[idx]) {
        dataPoint[`${a.name}_abb`] = a.monthlyData[idx].abb;
        dataPoint[`${a.name}_credits`] = a.monthlyData[idx].credits;
      }
    });
    return dataPoint;
  });

  return (
    <div>
      <PageHeader
        title="Compare Applicants"
        subtitle="Select up to 3 applicants to compare side-by-side"
      />

      {/* Applicant Selection */}
      <Card className="mb-6">
        <h3 className="text-sm font-semibold mb-3">Select Applicants to Compare</h3>
        <div className="flex flex-wrap gap-2">
          {applicants.map((applicant, idx) => (
            <button
              key={applicant.id}
              onClick={() => toggleSelection(applicant.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border-2 ${selectedIds.includes(applicant.id)
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                }`}
              style={selectedIds.includes(applicant.id) ? {
                borderColor: COLORS[selectedIds.indexOf(applicant.id)]
              } : {}}
            >
              {applicant.name}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2">
          {selectedIds.length} of 3 selected
        </p>
      </Card>

      {selectedApplicants.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-gray-500">Select at least one applicant to start comparison</p>
        </Card>
      ) : (
        <>
          {/* Side-by-side KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {selectedApplicants.map((applicant, idx) => (
              <Card key={applicant.id} className="border-l-4" style={{ borderLeftColor: COLORS[idx] }}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{applicant.name}</h3>
                    <p className="text-xs text-gray-500">{applicant.primaryAccount.bank}</p>
                  </div>
                  <StatusBadge status={applicant.foir.status} />
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">ABB</span>
                    <span className="font-medium">{formatCurrency(applicant.kpis.avgBankBalance)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Monthly Credits</span>
                    <span className="font-medium">{formatCurrency(applicant.kpis.avgMonthlyCredits)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Monthly Debits</span>
                    <span className="font-medium">{formatCurrency(applicant.kpis.avgMonthlyDebits)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">FOIR</span>
                    <span className="font-medium">{applicant.foir.foirPercentage.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Cheque Returns</span>
                    <span className="font-medium">{applicant.kpis.chequeReturns}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">High Risk Flags</span>
                    <span className="font-medium text-red-600">
                      {applicant.riskFlags.filter(f => f.severity === 'high').length}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* KPI Comparison Bar Chart */}
          <Card className="mb-6">
            <CardHeader
              title="KPI Comparison"
              subtitle="Side-by-side comparison of key metrics"
            />
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={comparisonKPIs} layout="vertical" margin={{ left: 120 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" tickFormatter={(v) => formatCurrencyShort(v)} />
                <YAxis type="category" dataKey="metric" tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Legend />
                {selectedApplicants.map((a, idx) => (
                  <Bar
                    key={a.id}
                    dataKey={a.name}
                    fill={COLORS[idx]}
                    name={a.name}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Trend Overlay Chart */}
          <Card className="mb-6">
            <CardHeader
              title="ABB Trend Comparison"
              subtitle="Average Bank Balance trend over 12 months"
            />
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tickFormatter={(v) => formatCurrencyShort(v)} />
                <Tooltip formatter={(v) => formatCurrency(v)} />
                <Legend />
                {selectedApplicants.map((a, idx) => (
                  <Line
                    key={a.id}
                    type="monotone"
                    dataKey={`${a.name}_abb`}
                    name={a.name}
                    stroke={COLORS[idx]}
                    strokeWidth={2}
                    dot={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Risk Flags Comparison */}
          <Card>
            <CardHeader
              title="Risk Flags Comparison"
              subtitle="Side-by-side view of system risk flags"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedApplicants.map((applicant, idx) => (
                <div key={applicant.id} className="border-l-4 pl-3" style={{ borderColor: COLORS[idx] }}>
                  <h4 className="font-medium text-sm mb-2">{applicant.name}</h4>
                  <ul className="text-xs space-y-1">
                    {applicant.riskFlags.map((flag, fidx) => (
                      <li key={fidx} className={
                        flag.severity === 'high' ? 'text-red-600' :
                          flag.severity === 'medium' ? 'text-amber-600' :
                            'text-emerald-600'
                      }>
                        • {flag.message}
                      </li>
                    ))}
                    {applicant.riskFlags.length === 0 && (
                      <li className="text-gray-500">No risk flags</li>
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  );
};
