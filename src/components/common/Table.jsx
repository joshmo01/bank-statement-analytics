import { useState } from 'react';

export const Table = ({ columns, data, sortable = true, onRowClick }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleSort = (key) => {
    if (!sortable) return;

    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig.key) return 0;

    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
    }

    const aStr = String(aValue).toLowerCase();
    const bStr = String(bValue).toLowerCase();

    if (sortConfig.direction === 'asc') {
      return aStr.localeCompare(bStr);
    }
    return bStr.localeCompare(aStr);
  });

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-xs bg-gray-50 rounded-lg overflow-hidden border border-gray-200">
        <thead className="bg-indigo-50">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => col.sortable !== false && handleSort(col.key)}
                className={`px-2 py-1.5 text-left font-semibold text-gray-600 border-b border-gray-200 ${sortable && col.sortable !== false ? 'cursor-pointer hover:bg-indigo-100' : ''
                  }`}
              >
                <div className="flex items-center gap-1">
                  {col.label}
                  {sortable && col.sortable !== false && sortConfig.key === col.key && (
                    <span className="text-blue-600">
                      {sortConfig.direction === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row, idx) => (
            <tr
              key={row.id || idx}
              onClick={() => onRowClick?.(row)}
              className={`border-b border-gray-200 last:border-b-0 ${onRowClick ? 'cursor-pointer hover:bg-gray-100' : ''
                }`}
            >
              {columns.map((col) => (
                <td key={col.key} className="px-2 py-1.5">
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
