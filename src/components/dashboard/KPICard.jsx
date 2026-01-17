export const KPICard = ({ label, value, subInfo, badge }) => {
  return (
    <div className="p-3 rounded-xl border border-gray-200 bg-gray-50">
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className="text-[15px] font-semibold text-gray-900">{value}</div>
      {subInfo && (
        <div className="text-xs text-gray-500 mt-0.5">{subInfo}</div>
      )}
      {badge && (
        <div className="mt-1">
          <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] border ${badge.type === 'warning'
              ? 'bg-amber-50 text-amber-600 border-amber-300'
              : badge.type === 'danger'
                ? 'bg-red-50 text-red-600 border-red-300'
                : 'bg-blue-50 text-blue-600 border-blue-300'
            }`}>
            {badge.text}
          </span>
        </div>
      )}
    </div>
  );
};
