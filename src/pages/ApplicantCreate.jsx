import { useNavigate } from 'react-router-dom';
import { useApplicant } from '../context/ApplicantContext';
import { PageHeader } from '../components/layout/Header';
import { ApplicantForm } from '../components/forms/ApplicantForm';

export const ApplicantCreate = () => {
  const { addApplicant, setCurrentApplicant } = useApplicant();
  const navigate = useNavigate();

  const handleSubmit = (formData) => {
    const newApplicant = {
      ...formData,
      id: Date.now().toString(),
      uploadedDate: new Date().toISOString().split('T')[0],
      monthlyData: generateMockMonthlyData(formData),
      riskFlags: generateRiskFlags(formData)
    };

    addApplicant(newApplicant);
    setCurrentApplicant(newApplicant.id);
    navigate('/');
  };

  return (
    <div>
      <PageHeader
        title="New Applicant"
        subtitle="Add a new bank statement analytics record"
      />
      <ApplicantForm onSubmit={handleSubmit} />
    </div>
  );
};

// Helper to generate mock monthly data based on KPIs
function generateMockMonthlyData(formData) {
  const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
  const baseABB = formData.kpis.avgBankBalance;
  const baseCredits = formData.kpis.avgMonthlyCredits;
  const baseDebits = formData.kpis.avgMonthlyDebits;
  const baseEMI = formData.kpis.avgMonthlyEMI;

  return months.map((month, idx) => {
    const variance = 0.9 + Math.random() * 0.2; // 90-110% variance
    return {
      month: `${month} 2024`,
      abb: Math.round(baseABB * variance),
      credits: Math.round(baseCredits * variance),
      debits: Math.round(baseDebits * variance),
      emiTotal: baseEMI
    };
  });
}

// Helper to generate risk flags based on KPIs
function generateRiskFlags(formData) {
  const flags = [];
  const foir = formData.kpis.avgMonthlyCredits > 0
    ? (formData.kpis.avgMonthlyEMI / formData.kpis.avgMonthlyCredits) * 100
    : 0;

  if (foir > 45) {
    flags.push({ severity: 'high', message: `FOIR at ${foir.toFixed(1)}% – limited repayment capacity.` });
  }

  if (formData.kpis.chequeReturns > 2) {
    flags.push({ severity: 'high', message: `${formData.kpis.chequeReturns} EMI bounces in last 12 months – significant credit risk.` });
  } else if (formData.kpis.chequeReturns > 0) {
    flags.push({ severity: 'medium', message: `${formData.kpis.chequeReturns} EMI bounce(s) in last 12 months – seek explanation.` });
  }

  if (formData.kpis.cashDepositsShare > 40) {
    flags.push({ severity: 'high', message: `${formData.kpis.cashDepositsShare}% cash deposit share – income source verification needed.` });
  } else if (formData.kpis.cashDepositsShare > 25) {
    flags.push({ severity: 'medium', message: `${formData.kpis.cashDepositsShare}% cash deposit share – moderate, verify sources.` });
  }

  if (formData.kpis.avgMonthlyCredits > formData.kpis.avgMonthlyDebits) {
    flags.push({ severity: 'positive', message: 'Surplus cash flow – good repayment indicator.' });
  }

  if (foir < 30 && formData.kpis.chequeReturns === 0) {
    flags.push({ severity: 'positive', message: 'Low FOIR and clean repayment history.' });
  }

  return flags;
}
