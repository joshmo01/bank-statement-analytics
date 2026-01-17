export const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-gray-100 text-gray-700 border-gray-300',
    primary: 'bg-blue-50 text-blue-600 border-blue-300',
    success: 'bg-emerald-50 text-emerald-600 border-emerald-300',
    warning: 'bg-amber-50 text-amber-600 border-amber-300',
    danger: 'bg-red-50 text-red-600 border-red-300',
    purple: 'bg-purple-50 text-purple-600 border-purple-300'
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs border whitespace-nowrap ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export const TagBadge = ({ type, children }) => {
  const types = {
    emi: 'bg-blue-50 text-blue-600 border-blue-300',
    salary: 'bg-emerald-50 text-emerald-600 border-emerald-300',
    rotation: 'bg-red-50 text-red-600 border-red-300',
    warning: 'bg-amber-50 text-amber-600 border-amber-300'
  };

  return (
    <span className={`inline-block px-1.5 py-0.5 rounded-full text-[10px] border ${types[type] || types.emi}`}>
      {children}
    </span>
  );
};

export const StatusBadge = ({ status }) => {
  const statuses = {
    ok: { label: 'Within Policy', className: 'bg-emerald-50 text-emerald-600 border-emerald-300' },
    caution: { label: 'Needs Review', className: 'bg-amber-50 text-amber-600 border-amber-300' },
    high: { label: 'High Risk', className: 'bg-red-50 text-red-600 border-red-300' }
  };

  const config = statuses[status] || statuses.ok;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs border ${config.className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
      {config.label}
    </span>
  );
};
