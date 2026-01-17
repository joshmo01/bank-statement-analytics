import { Table } from '../common/Table';
import { TagBadge } from '../common/Badge';
import { formatCurrency } from '../../utils/formatters';

const getTypeTag = (type) => {
  const typeMap = {
    'Salary Credit': 'salary',
    'Business Income': 'salary',
    'Wallet Loading': 'warning',
    'Possible Inter-company': 'rotation',
    'Informal Borrowing': 'rotation',
    'Investment': 'emi',
    'Rent': 'emi',
    'Internal Household': 'emi'
  };
  return typeMap[type] || 'emi';
};

export const RecurringTransactionsTable = ({ transactions }) => {
  if (!transactions || transactions.length === 0) {
    return <p className="text-xs text-gray-500">No recurring transactions detected.</p>;
  }

  const columns = [
    {
      key: 'counterparty',
      label: 'Counterparty'
    },
    {
      key: 'type',
      label: 'Type',
      render: (value) => (
        <TagBadge type={getTypeTag(value)}>{value}</TagBadge>
      )
    },
    {
      key: 'frequency',
      label: 'Freq / Month'
    },
    {
      key: 'netFlow',
      label: 'Net Flow (Monthly)',
      render: (value) => (
        <span className={value >= 0 ? 'text-emerald-600' : 'text-red-600'}>
          {value >= 0 ? '+' : ''}{formatCurrency(Math.abs(value))}
        </span>
      )
    }
  ];

  return (
    <div>
      <h4 className="text-xs font-semibold text-gray-900 mt-3 mb-2">
        Recurring Credits / Debits – Counterparty Patterns
      </h4>
      <Table columns={columns} data={transactions} />
    </div>
  );
};
