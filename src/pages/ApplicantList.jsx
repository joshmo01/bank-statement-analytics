import { Link, useNavigate } from 'react-router-dom';
import { useApplicant } from '../context/ApplicantContext';
import { PageHeader } from '../components/layout/Header';
import { Card } from '../components/common/Card';
import { Badge, StatusBadge } from '../components/common/Badge';
import { formatCurrency, formatDate } from '../utils/formatters';

export const ApplicantList = () => {
  const { applicants, setCurrentApplicant, deleteApplicant } = useApplicant();
  const navigate = useNavigate();

  const handleViewDashboard = (id) => {
    setCurrentApplicant(id);
    navigate('/');
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      deleteApplicant(id);
    }
  };

  return (
    <div>
      <PageHeader
        title="Applicants"
        subtitle={`${applicants.length} applicants in the system`}
        action={
          <Link
            to="/applicants/new"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            + New Applicant
          </Link>
        }
      />

      <div className="grid gap-4">
        {applicants.map((applicant) => (
          <Card key={applicant.id} className="hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start flex-wrap gap-4">
              <div className="flex-1 min-w-[200px]">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{applicant.name}</h3>
                  <StatusBadge status={applicant.foir.status} />
                </div>
                <p className="text-sm text-gray-500 mb-2">
                  {applicant.primaryAccount.bank} – {applicant.primaryAccount.accountNumber}
                </p>
                <div className="flex gap-2 flex-wrap">
                  <Badge>Uploaded: {formatDate(applicant.uploadedDate)}</Badge>
                  <Badge variant="primary">{applicant.mode}</Badge>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div>
                  <p className="text-xs text-gray-500">ABB</p>
                  <p className="text-sm font-semibold">{formatCurrency(applicant.kpis.avgBankBalance)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Credits</p>
                  <p className="text-sm font-semibold">{formatCurrency(applicant.kpis.avgMonthlyCredits)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">FOIR</p>
                  <p className="text-sm font-semibold">{applicant.foir.foirPercentage.toFixed(1)}%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Risk Flags</p>
                  <p className="text-sm font-semibold">
                    {applicant.riskFlags.filter(f => f.severity === 'high').length} High
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleViewDashboard(applicant.id)}
                  className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors"
                >
                  View Dashboard
                </button>
                <Link
                  to={`/applicants/${applicant.id}/edit`}
                  className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-200 transition-colors"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(applicant.id, applicant.name)}
                  className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-medium hover:bg-red-100 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </Card>
        ))}

        {applicants.length === 0 && (
          <Card className="text-center py-12">
            <p className="text-gray-500 mb-4">No applicants found</p>
            <Link
              to="/applicants/new"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Add First Applicant
            </Link>
          </Card>
        )}
      </div>
    </div>
  );
};
