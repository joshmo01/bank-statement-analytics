export const Card = ({ children, className = '' }) => {
  return (
    <div className={`bg-white rounded-2xl p-5 shadow-sm border border-gray-200 ${className}`}>
      {children}
    </div>
  );
};

export const CardHeader = ({ title, subtitle, action }) => {
  return (
    <div className="flex justify-between items-baseline mb-3 gap-2 flex-wrap">
      <div>
        <h3 className="text-[15px] font-semibold text-gray-900">{title}</h3>
        {subtitle && (
          <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
};

export const SectionTitle = ({ children }) => {
  return (
    <h4 className="text-xs font-semibold text-gray-900 mt-3 mb-2">
      {children}
    </h4>
  );
};
