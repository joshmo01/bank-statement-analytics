export const calculateFOIR = (monthlyIncome, monthlyEMI) => {
  if (monthlyIncome === 0) return 0;
  return (monthlyEMI / monthlyIncome) * 100;
};

export const getFOIRStatus = (foirPercentage) => {
  if (foirPercentage < 35) return 'ok';
  if (foirPercentage < 50) return 'caution';
  return 'high';
};

export const calculateAverages = (monthlyData) => {
  if (!monthlyData || monthlyData.length === 0) return {};

  const total = monthlyData.reduce((acc, month) => ({
    abb: acc.abb + month.abb,
    credits: acc.credits + month.credits,
    debits: acc.debits + month.debits,
    emiTotal: acc.emiTotal + month.emiTotal
  }), { abb: 0, credits: 0, debits: 0, emiTotal: 0 });

  const count = monthlyData.length;

  return {
    avgBankBalance: Math.round(total.abb / count),
    avgMonthlyCredits: Math.round(total.credits / count),
    avgMonthlyDebits: Math.round(total.debits / count),
    avgMonthlyEMI: Math.round(total.emiTotal / count)
  };
};

export const calculateSurplusMonths = (monthlyData) => {
  if (!monthlyData) return { surplus: 0, total: 0 };

  const surplusMonths = monthlyData.filter(m => m.credits > m.debits).length;
  return {
    surplus: surplusMonths,
    total: monthlyData.length
  };
};

export const calculateTotalEMI = (emiObligations) => {
  if (!emiObligations) return 0;
  return emiObligations.reduce((sum, emi) => sum + emi.amount, 0);
};

export const normalizeDataForChart = (monthlyData) => {
  if (!monthlyData || monthlyData.length === 0) return [];

  const maxAbb = Math.max(...monthlyData.map(m => m.abb));
  const maxCredits = Math.max(...monthlyData.map(m => m.credits));
  const maxDebits = Math.max(...monthlyData.map(m => m.debits));
  const maxEmi = Math.max(...monthlyData.map(m => m.emiTotal));

  return monthlyData.map(m => ({
    month: m.month.split(' ')[0],
    abb: maxAbb > 0 ? (m.abb / maxAbb) * 100 : 0,
    credits: maxCredits > 0 ? (m.credits / maxCredits) * 100 : 0,
    debits: maxDebits > 0 ? (m.debits / maxDebits) * 100 : 0,
    emiTotal: maxEmi > 0 ? (m.emiTotal / maxEmi) * 100 : 0,
    rawAbb: m.abb,
    rawCredits: m.credits,
    rawDebits: m.debits,
    rawEmiTotal: m.emiTotal
  }));
};
