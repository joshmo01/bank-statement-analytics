import { useApplicant } from '../context/ApplicantContext';
import { Header } from '../components/layout/Header';
import { Card, CardHeader } from '../components/common/Card';
import { KPIGrid } from '../components/dashboard/KPIGrid';
import { CashFlowTrendChart } from '../components/dashboard/CashFlowTrendChart';
import { SpendAnalysisPieChart } from '../components/dashboard/SpendAnalysisPieChart';
import { RiskFlags } from '../components/dashboard/RiskFlags';
import { EMIObligationsTable } from '../components/tables/EMIObligationsTable';
import { RecurringTransactionsTable } from '../components/tables/RecurringTransactionsTable';
import { CircularMovementTable } from '../components/tables/CircularMovementTable';
import { FOIRCalculation } from '../components/foir/FOIRCalculation';

export const Dashboard = () => {
  const { currentApplicant } = useApplicant();

  if (!currentApplicant) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">No applicant selected. Please select an applicant from the sidebar.</p>
      </div>
    );
  }

  return (
    <div>
      <Header />

      <div className="grid grid-cols-1 lg:grid-cols-[2.2fr_1.8fr] gap-5 mb-5">
        {/* Left Column - Trends, KPIs, Pie */}
        <Card>
          <CardHeader
            title="Cash Flow Trends & ABB"
            subtitle="Overlapping trends for ABB, credits, debits & obligations (last 12 months)"
          />

          <CashFlowTrendChart monthlyData={currentApplicant.monthlyData} />

          <KPIGrid kpis={currentApplicant.kpis} />

          <SpendAnalysisPieChart
            spendBreakdown={currentApplicant.spendBreakdown}
            avgMonthlyDebits={currentApplicant.kpis.avgMonthlyDebits}
          />
        </Card>

        {/* Right Column - Obligations, Patterns, FOIR */}
        <Card>
          <CardHeader
            title="Obligations, Patterns & FOIR"
            subtitle="EMIs, recurring movements & leverage from bank statements"
          />

          <EMIObligationsTable obligations={currentApplicant.emiObligations} />

          <RecurringTransactionsTable transactions={currentApplicant.recurringTransactions} />

          <CircularMovementTable movements={currentApplicant.circularMovements} />

          <FOIRCalculation foir={currentApplicant.foir} />

          <RiskFlags flags={currentApplicant.riskFlags} />
        </Card>
      </div>
    </div>
  );
};
