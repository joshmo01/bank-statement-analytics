import { formatCurrency } from '../../utils/formatters';
import { StatusBadge } from '../common/Badge';

export const FOIRCalculation = ({ foir }) => {
  if (!foir) return null;

  const getMessage = (status) => {
    switch (status) {
      case 'ok':
        return 'FOIR within typical policy comfort (< 40%) – scope for additional obligation subject to bureau & income checks.';
      case 'caution':
        return 'FOIR approaching limit (35-50%) – careful assessment needed for additional obligation.';
      case 'high':
        return 'FOIR exceeds comfort zone (> 50%) – high risk, limited capacity for additional obligation.';
      default:
        return '';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'ok':
        return 'bg-emerald-50 text-emerald-600 border-emerald-300';
      case 'caution':
        return 'bg-amber-50 text-amber-600 border-amber-300';
      case 'high':
        return 'bg-red-50 text-red-600 border-red-300';
      default:
        return 'bg-gray-50 text-gray-600 border-gray-300';
    }
  };

  return (
    <div>
      <h4 className="text-xs font-semibold text-gray-900 mt-3 mb-2">
        FOIR (Fixed Obligation to Income Ratio) from Bank Credits
      </h4>
      <div className="p-3 rounded-xl border border-gray-200 bg-gray-50 text-sm">
        <div className="flex justify-between mb-1">
          <span className="text-gray-600">Avg Net Monthly Credits (Salary + regular income)</span>
          <span className="font-semibold text-gray-900">{formatCurrency(foir.netMonthlyIncome)}</span>
        </div>
        <div className="flex justify-between mb-1">
          <span className="text-gray-600">Total Monthly EMI Obligations (detected)</span>
          <span className="font-semibold text-gray-900">{formatCurrency(foir.totalMonthlyEMI)}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-gray-600">FOIR (based on bank statements)</span>
          <span className="font-semibold text-gray-900">{foir.foirPercentage.toFixed(1)}%</span>
        </div>

        <div className={`flex items-center gap-2 p-2 rounded-full text-xs border ${getStatusClass(foir.status)}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
          {getMessage(foir.status)}
        </div>

        <p className="text-xs text-gray-500 mt-2">
          <strong className="text-gray-700">Note:</strong>{' '}
          FOIR derived from in-bank credits & detected EMIs; final FOIR to include off-us EMIs / obligations if any.
        </p>
      </div>
    </div>
  );
};
