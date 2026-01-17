import { useState } from 'react';
import { Card } from '../common/Card';

const defaultApplicant = {
  name: '',
  primaryAccount: {
    bank: '',
    accountNumber: ''
  },
  periodAnalyzed: {
    start: '',
    end: ''
  },
  uploadedDate: new Date().toISOString().split('T')[0],
  mode: 'Net banking PDFs',
  monthlyData: [],
  kpis: {
    avgBankBalance: 0,
    avgMonthlyCredits: 0,
    avgMonthlyDebits: 0,
    avgMonthlyEMI: 0,
    chequeReturns: 0,
    cashDepositsShare: 0
  },
  spendBreakdown: {
    emisAndLoans: 0,
    essentialLiving: 0,
    businessExpenses: 0,
    discretionary: 0,
    unexplainedTransfers: 0
  },
  emiObligations: [],
  recurringTransactions: [],
  circularMovements: [],
  foir: {
    netMonthlyIncome: 0,
    totalMonthlyEMI: 0,
    foirPercentage: 0,
    status: 'ok'
  },
  riskFlags: []
};

export const ApplicantForm = ({ initialData, onSubmit, isEdit = false }) => {
  const [formData, setFormData] = useState(initialData || defaultApplicant);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleKPIChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      kpis: {
        ...prev.kpis,
        [name]: parseFloat(value) || 0
      }
    }));
  };

  const handleSpendChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      spendBreakdown: {
        ...prev.spendBreakdown,
        [name]: parseFloat(value) || 0
      }
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.primaryAccount.bank.trim()) newErrors.bank = 'Bank name is required';
    if (!formData.primaryAccount.accountNumber.trim()) newErrors.accountNumber = 'Account number is required';
    if (!formData.periodAnalyzed.start) newErrors.start = 'Start date is required';
    if (!formData.periodAnalyzed.end) newErrors.end = 'End date is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Calculate FOIR
      const foir = formData.kpis.avgMonthlyCredits > 0
        ? (formData.kpis.avgMonthlyEMI / formData.kpis.avgMonthlyCredits) * 100
        : 0;
      const status = foir < 35 ? 'ok' : foir < 50 ? 'caution' : 'high';

      const updatedFormData = {
        ...formData,
        foir: {
          netMonthlyIncome: formData.kpis.avgMonthlyCredits,
          totalMonthlyEMI: formData.kpis.avgMonthlyEMI,
          foirPercentage: foir,
          status
        }
      };

      onSubmit(updatedFormData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <Card>
        <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Applicant Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Enter applicant name"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mode
            </label>
            <select
              name="mode"
              value={formData.mode}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="Net banking PDFs">Net banking PDFs</option>
              <option value="Statement PDF">Statement PDF</option>
              <option value="Perfios API">Perfios API</option>
              <option value="Manual Entry">Manual Entry</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bank Name *
            </label>
            <input
              type="text"
              name="primaryAccount.bank"
              value={formData.primaryAccount.bank}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.bank ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="e.g., HDFC Bank"
            />
            {errors.bank && <p className="text-red-500 text-xs mt-1">{errors.bank}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Account Number *
            </label>
            <input
              type="text"
              name="primaryAccount.accountNumber"
              value={formData.primaryAccount.accountNumber}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.accountNumber ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="e.g., 5XXX1209"
            />
            {errors.accountNumber && <p className="text-red-500 text-xs mt-1">{errors.accountNumber}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Period Start *
            </label>
            <input
              type="date"
              name="periodAnalyzed.start"
              value={formData.periodAnalyzed.start}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.start ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.start && <p className="text-red-500 text-xs mt-1">{errors.start}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Period End *
            </label>
            <input
              type="date"
              name="periodAnalyzed.end"
              value={formData.periodAnalyzed.end}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.end ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.end && <p className="text-red-500 text-xs mt-1">{errors.end}</p>}
          </div>
        </div>
      </Card>

      {/* KPIs */}
      <Card>
        <h3 className="text-lg font-semibold mb-4">Key Performance Indicators</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Avg Bank Balance (₹)
            </label>
            <input
              type="number"
              name="avgBankBalance"
              value={formData.kpis.avgBankBalance}
              onChange={handleKPIChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Avg Monthly Credits (₹)
            </label>
            <input
              type="number"
              name="avgMonthlyCredits"
              value={formData.kpis.avgMonthlyCredits}
              onChange={handleKPIChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Avg Monthly Debits (₹)
            </label>
            <input
              type="number"
              name="avgMonthlyDebits"
              value={formData.kpis.avgMonthlyDebits}
              onChange={handleKPIChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Avg Monthly EMI (₹)
            </label>
            <input
              type="number"
              name="avgMonthlyEMI"
              value={formData.kpis.avgMonthlyEMI}
              onChange={handleKPIChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cheque Returns
            </label>
            <input
              type="number"
              name="chequeReturns"
              value={formData.kpis.chequeReturns}
              onChange={handleKPIChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Cash Deposits Share (%)
            </label>
            <input
              type="number"
              name="cashDepositsShare"
              value={formData.kpis.cashDepositsShare}
              onChange={handleKPIChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </Card>

      {/* Spend Breakdown */}
      <Card>
        <h3 className="text-lg font-semibold mb-4">Spend Breakdown (%)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              EMIs & Loans
            </label>
            <input
              type="number"
              name="emisAndLoans"
              value={formData.spendBreakdown.emisAndLoans}
              onChange={handleSpendChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Essential Living
            </label>
            <input
              type="number"
              name="essentialLiving"
              value={formData.spendBreakdown.essentialLiving}
              onChange={handleSpendChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Business Expenses
            </label>
            <input
              type="number"
              name="businessExpenses"
              value={formData.spendBreakdown.businessExpenses}
              onChange={handleSpendChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Discretionary
            </label>
            <input
              type="number"
              name="discretionary"
              value={formData.spendBreakdown.discretionary}
              onChange={handleSpendChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Unexplained Transfers
            </label>
            <input
              type="number"
              name="unexplainedTransfers"
              value={formData.spendBreakdown.unexplainedTransfers}
              onChange={handleSpendChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </Card>

      {/* Submit */}
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg font-medium hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          {isEdit ? 'Update Applicant' : 'Create Applicant'}
        </button>
      </div>
    </form>
  );
};
