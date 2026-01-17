import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApplicant } from '../context/ApplicantContext';
import { PageHeader } from '../components/layout/Header';
import { ApplicantForm } from '../components/forms/ApplicantForm';
import PDFUpload from '../components/forms/PDFUpload';

export const ApplicantCreate = () => {
  const { addApplicant, addApplicantFromPDF, setCurrentApplicant, applicants } = useApplicant();
  const navigate = useNavigate();
  const [mode, setMode] = useState('pdf'); // 'pdf' or 'manual'
  const [parseSuccess, setParseSuccess] = useState(false);
  const [parsedApplicant, setParsedApplicant] = useState(null);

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

  const handlePDFParsed = (parsedData) => {
    const applicant = addApplicantFromPDF(parsedData);
    setParsedApplicant(applicant);
    setParseSuccess(true);
  };

  const handleViewDashboard = () => {
    // Use the parsed applicant's ID directly since state might not be updated yet
    if (parsedApplicant?.id) {
      setCurrentApplicant(parsedApplicant.id);
    } else {
      // Fallback to latest applicant
      const latestApplicant = applicants[applicants.length - 1];
      if (latestApplicant) {
        setCurrentApplicant(latestApplicant.id);
      }
    }
    navigate('/');
  };

  const handleUploadAnother = () => {
    setParseSuccess(false);
    setParsedApplicant(null);
  };

  return (
    <div>
      <PageHeader
        title="New Applicant"
        subtitle="Add a new bank statement analytics record"
      />

      {/* Mode Toggle */}
      <div className="mb-6">
        <div className="bg-white rounded-lg p-1 inline-flex shadow-sm border border-gray-200">
          <button
            onClick={() => setMode('pdf')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              mode === 'pdf'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              Upload PDF
            </span>
          </button>
          <button
            onClick={() => setMode('manual')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              mode === 'manual'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Manual Entry
            </span>
          </button>
        </div>
      </div>

      {/* PDF Upload Mode */}
      {mode === 'pdf' && !parseSuccess && (
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Upload Bank Statement PDF
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            Upload a bank statement PDF to automatically extract transaction data and calculate analytics.
            Currently supports Axis Bank statements.
          </p>
          <PDFUpload
            onParsed={handlePDFParsed}
            onError={(error) => console.error('PDF parse error:', error)}
          />
        </div>
      )}

      {/* Success State */}
      {mode === 'pdf' && parseSuccess && parsedApplicant && (
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="text-center">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Statement Parsed Successfully!
            </h3>
            <p className="text-gray-600 mb-6">
              Created analytics profile for <strong>{parsedApplicant.name}</strong>
            </p>

            {/* Summary Card */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left max-w-md mx-auto">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-gray-500">Bank:</span>
                  <p className="font-medium">{parsedApplicant.primaryAccount?.bank}</p>
                </div>
                <div>
                  <span className="text-gray-500">Account:</span>
                  <p className="font-medium">{parsedApplicant.primaryAccount?.accountNumber}</p>
                </div>
                <div>
                  <span className="text-gray-500">Period:</span>
                  <p className="font-medium">
                    {parsedApplicant.periodAnalyzed?.start} to {parsedApplicant.periodAnalyzed?.end}
                  </p>
                </div>
                <div>
                  <span className="text-gray-500">Transactions:</span>
                  <p className="font-medium">{parsedApplicant.rawTransactions?.length || 0}</p>
                </div>
                <div>
                  <span className="text-gray-500">Avg Balance:</span>
                  <p className="font-medium">₹{parsedApplicant.kpis?.avgBankBalance?.toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-gray-500">FOIR:</span>
                  <p className="font-medium">{parsedApplicant.foir?.foirPercentage?.toFixed(1)}%</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 justify-center">
              <button
                onClick={handleViewDashboard}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                View Dashboard
              </button>
              <button
                onClick={handleUploadAnother}
                className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                Upload Another
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manual Entry Mode */}
      {mode === 'manual' && <ApplicantForm onSubmit={handleSubmit} />}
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
