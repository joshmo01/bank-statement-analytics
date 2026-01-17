import { Table } from '../common/Table';
import { TagBadge } from '../common/Badge';
import { formatCurrency } from '../../utils/formatters';

export const EMIObligationsTable = ({ obligations, onEdit, onDelete }) => {
  if (!obligations || obligations.length === 0) {
    return <p className="text-xs text-gray-500">No EMI obligations detected.</p>;
  }

  const columns = [
    {
      key: 'lender',
      label: 'Lender / Product',
      render: (value, row) => (
        <span>
          {row.lender} – {row.product}{' '}
          <TagBadge type="emi">{row.type}</TagBadge>
        </span>
      )
    },
    {
      key: 'amount',
      label: 'EMI Amt',
      render: (value) => formatCurrency(value)
    },
    {
      key: 'debitDate',
      label: 'Debit Date (pattern)'
    },
    {
      key: 'account',
      label: 'Debit Account'
    },
    ...(onEdit || onDelete ? [{
      key: 'actions',
      label: 'Actions',
      sortable: false,
      render: (_, row) => (
        <div className="flex gap-2">
          {onEdit && (
            <button
              onClick={(e) => { e.stopPropagation(); onEdit(row); }}
              className="text-blue-600 hover:text-blue-800 text-xs"
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(row.id); }}
              className="text-red-600 hover:text-red-800 text-xs"
            >
              Delete
            </button>
          )}
        </div>
      )
    }] : [])
  ];

  return (
    <div>
      <h4 className="text-xs font-semibold text-gray-900 mt-3 mb-2">
        Detected EMIs / Loan Obligations
      </h4>
      <Table columns={columns} data={obligations} />
    </div>
  );
};
