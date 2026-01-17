import { Table } from '../common/Table';
import { TagBadge } from '../common/Badge';

export const CircularMovementTable = ({ movements }) => {
  if (!movements || movements.length === 0) {
    return (
      <div>
        <h4 className="text-xs font-semibold text-gray-900 mt-3 mb-2">
          Inter-company / Circular Money Movement (Flagged)
        </h4>
        <p className="text-xs text-emerald-600 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
          No circular money movement patterns detected.
        </p>
      </div>
    );
  }

  const columns = [
    {
      key: 'pattern',
      label: 'Pattern'
    },
    {
      key: 'observation',
      label: 'Observation'
    },
    {
      key: 'uwNote',
      label: 'UW Note',
      render: (value) => (
        <TagBadge type="rotation">{value}</TagBadge>
      )
    }
  ];

  return (
    <div>
      <h4 className="text-xs font-semibold text-gray-900 mt-3 mb-2">
        Inter-company / Circular Money Movement (Flagged)
      </h4>
      <Table columns={columns} data={movements} sortable={false} />
    </div>
  );
};
