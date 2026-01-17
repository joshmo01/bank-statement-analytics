export const RiskFlags = ({ flags }) => {
  if (!flags || flags.length === 0) return null;

  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'high':
        return 'text-red-600 font-semibold';
      case 'medium':
        return 'text-amber-600 font-semibold';
      case 'positive':
        return 'text-emerald-600';
      default:
        return 'text-gray-600';
    }
  };

  const getSeverityLabel = (severity) => {
    switch (severity) {
      case 'high':
        return 'High:';
      case 'medium':
        return 'Medium:';
      case 'positive':
        return 'Positive:';
      default:
        return '';
    }
  };

  return (
    <div>
      <h4 className="text-xs font-semibold text-gray-900 mt-3 mb-2">
        System Risk Flags (Bank Statement)
      </h4>
      <ul className="list-disc pl-5 text-xs text-gray-500 space-y-1">
        {flags.map((flag, idx) => (
          <li key={idx}>
            <span className={getSeverityClass(flag.severity)}>
              {getSeverityLabel(flag.severity)}
            </span>{' '}
            <span className="text-gray-600">{flag.message}</span>
          </li>
        ))}
      </ul>
      <p className="text-xs text-gray-500 mt-3">
        <strong className="text-gray-700">UW Hint:</strong>{' '}
        Use this view jointly with bureau & GST analytics to finalise limit, structure and repayment comfort.
        Where rotation or unexplained movements are flagged, insist on clarification and supporting documents.
      </p>
    </div>
  );
};
