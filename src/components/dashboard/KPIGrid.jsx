import { KPICard } from './KPICard';
import { formatCurrency } from '../../utils/formatters';

export const KPIGrid = ({ kpis }) => {
  if (!kpis) return null;

  const kpiData = [
    {
      label: 'Avg Bank Balance (ABB) – last 6 months',
      value: formatCurrency(kpis.avgBankBalance),
      subInfo: 'Weighted across analysed accounts'
    },
    {
      label: 'Avg Monthly Credits (Income)',
      value: formatCurrency(kpis.avgMonthlyCredits),
      subInfo: 'Salary + business credits'
    },
    {
      label: 'Avg Monthly Debits (Total Outflow)',
      value: formatCurrency(kpis.avgMonthlyDebits),
      subInfo: 'Including EMIs, spends & transfers'
    },
    {
      label: 'Avg Monthly EMI Obligations',
      value: formatCurrency(kpis.avgMonthlyEMI),
      subInfo: 'As per detected EMI patterns'
    },
    {
      label: 'Cheque / ECS Returns',
      value: kpis.chequeReturns === 0 ? 'None' : `${kpis.chequeReturns} (EMI bounce)`,
      subInfo: 'Last 12 months',
      badge: kpis.chequeReturns > 0
        ? { text: 'UW to review reason', type: 'danger' }
        : null
    },
    {
      label: 'Cash Deposits Share',
      value: `${kpis.cashDepositsShare}%`,
      subInfo: kpis.cashDepositsShare > 30
        ? 'High cash usage – verify sources'
        : 'Of total credits – moderate cash usage',
      badge: kpis.cashDepositsShare > 30
        ? { text: 'High cash usage', type: 'warning' }
        : null
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-3 mb-3">
      {kpiData.map((kpi, idx) => (
        <KPICard
          key={idx}
          label={kpi.label}
          value={kpi.value}
          subInfo={kpi.subInfo}
          badge={kpi.badge}
        />
      ))}
    </div>
  );
};
