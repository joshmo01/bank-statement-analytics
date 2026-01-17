import { Link } from 'react-router-dom';
import { useApplicant } from '../../context/ApplicantContext';
import { Badge } from '../common/Badge';
import { formatDate } from '../../utils/formatters';

export const Header = () => {
  const { currentApplicant } = useApplicant();

  if (!currentApplicant) return null;

  const periodStart = formatDate(currentApplicant.periodAnalyzed.start);
  const periodEnd = formatDate(currentApplicant.periodAnalyzed.end);

  return (
    <header className="flex justify-between items-center mb-4 gap-4 flex-wrap">
      <div>
        <h1 className="text-xl font-semibold text-gray-900 m-0">
          Bank Statement Analytics Summary
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Applicant: <strong className="text-gray-700">{currentApplicant.name}</strong>
          <span className="mx-2">•</span>
          Primary Account: <strong className="text-gray-700">
            {currentApplicant.primaryAccount.bank} – {currentApplicant.primaryAccount.accountNumber}
          </strong>
          <span className="mx-2">•</span>
          Period Analysed: <strong className="text-gray-700">{periodStart} – {periodEnd}</strong>
        </p>
      </div>
      <div className="flex gap-2 flex-wrap">
        <Badge variant="primary">Bank Statement OCR / Analytics</Badge>
        <Badge>Uploaded: {formatDate(currentApplicant.uploadedDate)}</Badge>
        <Badge>Mode: {currentApplicant.mode}</Badge>
      </div>
    </header>
  );
};

export const PageHeader = ({ title, subtitle, action }) => {
  return (
    <header className="flex justify-between items-center mb-6 gap-4 flex-wrap">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900 m-0">{title}</h1>
        {subtitle && (
          <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
        )}
      </div>
      {action && <div>{action}</div>}
    </header>
  );
};
