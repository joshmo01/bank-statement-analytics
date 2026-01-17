import { useParams, useNavigate } from 'react-router-dom';
import { useApplicant } from '../context/ApplicantContext';
import { PageHeader } from '../components/layout/Header';
import { ApplicantForm } from '../components/forms/ApplicantForm';

export const ApplicantEdit = () => {
  const { id } = useParams();
  const { applicants, updateApplicant, setCurrentApplicant } = useApplicant();
  const navigate = useNavigate();

  const applicant = applicants.find(a => a.id === id);

  if (!applicant) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Applicant not found</p>
        <button
          onClick={() => navigate('/applicants')}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Back to Applicants
        </button>
      </div>
    );
  }

  const handleSubmit = (formData) => {
    const updatedApplicant = {
      ...applicant,
      ...formData,
      id: applicant.id
    };

    updateApplicant(updatedApplicant);
    setCurrentApplicant(applicant.id);
    navigate('/');
  };

  return (
    <div>
      <PageHeader
        title={`Edit: ${applicant.name}`}
        subtitle="Update applicant bank statement analytics"
      />
      <ApplicantForm
        initialData={applicant}
        onSubmit={handleSubmit}
        isEdit={true}
      />
    </div>
  );
};
