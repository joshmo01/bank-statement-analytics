export const mockApplicants = [
  {
    id: "1",
    name: "Rahul Sharma",
    primaryAccount: {
      bank: "HDFC Bank",
      accountNumber: "5XXX1209"
    },
    periodAnalyzed: {
      start: "2024-04-01",
      end: "2025-03-31"
    },
    uploadedDate: "2026-01-12",
    mode: "Net banking PDFs",

    monthlyData: [
      { month: "Apr 2024", abb: 98000, credits: 175000, debits: 158000, emiTotal: 52300 },
      { month: "May 2024", abb: 105000, credits: 180000, debits: 162000, emiTotal: 52300 },
      { month: "Jun 2024", abb: 115000, credits: 185000, debits: 168000, emiTotal: 52300 },
      { month: "Jul 2024", abb: 120000, credits: 188000, debits: 172000, emiTotal: 52300 },
      { month: "Aug 2024", abb: 132000, credits: 192000, debits: 165000, emiTotal: 52300 },
      { month: "Sep 2024", abb: 138000, credits: 185000, debits: 160000, emiTotal: 52300 },
      { month: "Oct 2024", abb: 142000, credits: 188000, debits: 162000, emiTotal: 52300 },
      { month: "Nov 2024", abb: 145000, credits: 190000, debits: 165000, emiTotal: 52300 },
      { month: "Dec 2024", abb: 142000, credits: 185000, debits: 168000, emiTotal: 52300 },
      { month: "Jan 2025", abb: 140000, credits: 182000, debits: 160000, emiTotal: 52300 },
      { month: "Feb 2025", abb: 138000, credits: 180000, debits: 158000, emiTotal: 52300 },
      { month: "Mar 2025", abb: 135000, credits: 178000, debits: 155000, emiTotal: 52300 }
    ],

    kpis: {
      avgBankBalance: 142000,
      avgMonthlyCredits: 185000,
      avgMonthlyDebits: 163000,
      avgMonthlyEMI: 52300,
      chequeReturns: 1,
      cashDepositsShare: 12
    },

    spendBreakdown: {
      emisAndLoans: 32,
      essentialLiving: 23,
      businessExpenses: 23,
      discretionary: 14,
      unexplainedTransfers: 8
    },

    emiObligations: [
      { id: "e1", lender: "HDFC Bank", product: "Home Loan", type: "ECS", amount: 18900, debitDate: "5th", account: "HDFC 5XXX1209" },
      { id: "e2", lender: "ICICI Bank", product: "Personal Loan", type: "NACH", amount: 9750, debitDate: "12th", account: "HDFC 5XXX1209" },
      { id: "e3", lender: "NBFC A", product: "Gold Loan", type: "ECS", amount: 4100, debitDate: "21st", account: "SBI 3XXX8792" },
      { id: "e4", lender: "Credit Card – Bank B", product: "Card Bill", type: "Card Bill", amount: 6800, debitDate: "25th", account: "HDFC 5XXX1209" },
      { id: "e5", lender: "Other", product: "Consumer Finance", type: "EMI", amount: 12750, debitDate: "Varies", account: "UPI from HDFC" }
    ],

    recurringTransactions: [
      { id: "r1", counterparty: "ABC Solutions Pvt Ltd", type: "Salary Credit", frequency: "1 credit", netFlow: 96000 },
      { id: "r2", counterparty: "Self – Wallet / UPI (GPay/Paytm)", type: "Wallet Loading", frequency: "12–18 txns", netFlow: -18500 },
      { id: "r3", counterparty: "XYZ Enterprises", type: "Possible Inter-company", frequency: "3–5 cr / 3–5 dr", netFlow: 5000 },
      { id: "r4", counterparty: "Family Transfer – Spouse", type: "Internal Household", frequency: "2–3", netFlow: -20000 }
    ],

    circularMovements: [
      { id: "c1", pattern: "XYZ Enterprises ↔ Applicant A/c", observation: "Same-day credit & near-equal debit observed in 4 months", uwNote: "Possible rotation to inflate turnover / balance" },
      { id: "c2", pattern: "Wallet / Fintech ↔ Applicant A/c", observation: "Frequent load & withdraw, low closing balance", uwNote: "Clarify usage (business vs personal)" }
    ],

    foir: {
      netMonthlyIncome: 185000,
      totalMonthlyEMI: 52300,
      foirPercentage: 28.3,
      status: "ok"
    },

    riskFlags: [
      { severity: "high", message: "Inter-company style credits & debits with XYZ Enterprises – assess genuine business vs rotation." },
      { severity: "medium", message: "One EMI bounce in last 12 months – seek explanation & recovery proof." },
      { severity: "medium", message: "Moderate reliance on credit card & wallets – cross-check bureau and limits." },
      { severity: "positive", message: "Stable salary credits, improving ABB, surplus cash flow in majority of months." }
    ]
  },
  {
    id: "2",
    name: "Priya Patel",
    primaryAccount: {
      bank: "ICICI Bank",
      accountNumber: "2XXX4567"
    },
    periodAnalyzed: {
      start: "2024-04-01",
      end: "2025-03-31"
    },
    uploadedDate: "2026-01-10",
    mode: "Net banking PDFs",

    monthlyData: [
      { month: "Apr 2024", abb: 220000, credits: 320000, debits: 280000, emiTotal: 75000 },
      { month: "May 2024", abb: 235000, credits: 330000, debits: 285000, emiTotal: 75000 },
      { month: "Jun 2024", abb: 248000, credits: 340000, debits: 290000, emiTotal: 75000 },
      { month: "Jul 2024", abb: 260000, credits: 345000, debits: 295000, emiTotal: 75000 },
      { month: "Aug 2024", abb: 275000, credits: 355000, debits: 300000, emiTotal: 75000 },
      { month: "Sep 2024", abb: 288000, credits: 360000, debits: 305000, emiTotal: 75000 },
      { month: "Oct 2024", abb: 295000, credits: 365000, debits: 310000, emiTotal: 75000 },
      { month: "Nov 2024", abb: 302000, credits: 370000, debits: 315000, emiTotal: 75000 },
      { month: "Dec 2024", abb: 310000, credits: 380000, debits: 320000, emiTotal: 75000 },
      { month: "Jan 2025", abb: 318000, credits: 385000, debits: 325000, emiTotal: 75000 },
      { month: "Feb 2025", abb: 325000, credits: 390000, debits: 330000, emiTotal: 75000 },
      { month: "Mar 2025", abb: 332000, credits: 395000, debits: 335000, emiTotal: 75000 }
    ],

    kpis: {
      avgBankBalance: 284000,
      avgMonthlyCredits: 361000,
      avgMonthlyDebits: 307000,
      avgMonthlyEMI: 75000,
      chequeReturns: 0,
      cashDepositsShare: 5
    },

    spendBreakdown: {
      emisAndLoans: 25,
      essentialLiving: 28,
      businessExpenses: 30,
      discretionary: 12,
      unexplainedTransfers: 5
    },

    emiObligations: [
      { id: "e1", lender: "ICICI Bank", product: "Home Loan", type: "ECS", amount: 42000, debitDate: "5th", account: "ICICI 2XXX4567" },
      { id: "e2", lender: "SBI", product: "Car Loan", type: "NACH", amount: 18000, debitDate: "10th", account: "ICICI 2XXX4567" },
      { id: "e3", lender: "Bajaj Finance", product: "Personal Loan", type: "ECS", amount: 15000, debitDate: "15th", account: "ICICI 2XXX4567" }
    ],

    recurringTransactions: [
      { id: "r1", counterparty: "Tech Innovations Inc", type: "Salary Credit", frequency: "1 credit", netFlow: 280000 },
      { id: "r2", counterparty: "Self – Investment (MF/SIP)", type: "Investment", frequency: "1 txn", netFlow: -50000 },
      { id: "r3", counterparty: "Rent Payment", type: "Rent", frequency: "1 txn", netFlow: -35000 }
    ],

    circularMovements: [],

    foir: {
      netMonthlyIncome: 361000,
      totalMonthlyEMI: 75000,
      foirPercentage: 20.8,
      status: "ok"
    },

    riskFlags: [
      { severity: "positive", message: "Excellent repayment track record – zero bounces." },
      { severity: "positive", message: "Strong income growth trajectory with consistent surplus." },
      { severity: "positive", message: "Low cash deposit share indicates verifiable income sources." }
    ]
  },
  {
    id: "3",
    name: "Amit Kumar",
    primaryAccount: {
      bank: "SBI",
      accountNumber: "8XXX9012"
    },
    periodAnalyzed: {
      start: "2024-04-01",
      end: "2025-03-31"
    },
    uploadedDate: "2026-01-08",
    mode: "Statement PDF",

    monthlyData: [
      { month: "Apr 2024", abb: 45000, credits: 85000, debits: 82000, emiTotal: 35000 },
      { month: "May 2024", abb: 42000, credits: 82000, debits: 85000, emiTotal: 35000 },
      { month: "Jun 2024", abb: 38000, credits: 80000, debits: 84000, emiTotal: 35000 },
      { month: "Jul 2024", abb: 35000, credits: 78000, debits: 82000, emiTotal: 35000 },
      { month: "Aug 2024", abb: 32000, credits: 75000, debits: 80000, emiTotal: 35000 },
      { month: "Sep 2024", abb: 30000, credits: 72000, debits: 78000, emiTotal: 35000 },
      { month: "Oct 2024", abb: 28000, credits: 70000, debits: 76000, emiTotal: 35000 },
      { month: "Nov 2024", abb: 25000, credits: 68000, debits: 75000, emiTotal: 35000 },
      { month: "Dec 2024", abb: 22000, credits: 65000, debits: 72000, emiTotal: 35000 },
      { month: "Jan 2025", abb: 20000, credits: 62000, debits: 70000, emiTotal: 35000 },
      { month: "Feb 2025", abb: 18000, credits: 60000, debits: 68000, emiTotal: 35000 },
      { month: "Mar 2025", abb: 15000, credits: 58000, debits: 65000, emiTotal: 35000 }
    ],

    kpis: {
      avgBankBalance: 29000,
      avgMonthlyCredits: 71250,
      avgMonthlyDebits: 76417,
      avgMonthlyEMI: 35000,
      chequeReturns: 3,
      cashDepositsShare: 45
    },

    spendBreakdown: {
      emisAndLoans: 46,
      essentialLiving: 25,
      businessExpenses: 10,
      discretionary: 8,
      unexplainedTransfers: 11
    },

    emiObligations: [
      { id: "e1", lender: "SBI", product: "Personal Loan", type: "ECS", amount: 15000, debitDate: "5th", account: "SBI 8XXX9012" },
      { id: "e2", lender: "Bajaj Finance", product: "Consumer Durable", type: "NACH", amount: 8000, debitDate: "10th", account: "SBI 8XXX9012" },
      { id: "e3", lender: "HDFC Credit Card", product: "Credit Card", type: "Card Bill", amount: 12000, debitDate: "20th", account: "SBI 8XXX9012" }
    ],

    recurringTransactions: [
      { id: "r1", counterparty: "Small Business Income", type: "Business Income", frequency: "Variable", netFlow: 55000 },
      { id: "r2", counterparty: "Cash Deposits", type: "Cash", frequency: "8-10 txns", netFlow: 30000 },
      { id: "r3", counterparty: "Personal Loans – Friends", type: "Informal Borrowing", frequency: "2-3 txns", netFlow: 15000 }
    ],

    circularMovements: [
      { id: "c1", pattern: "Personal Loans ↔ Cash Deposits", observation: "Informal borrowing followed by cash deposits", uwNote: "High risk – unclear income sources" },
      { id: "c2", pattern: "Credit Card ↔ UPI Transfers", observation: "Card payments followed by similar UPI credits", uwNote: "Possible circular credit usage" }
    ],

    foir: {
      netMonthlyIncome: 71250,
      totalMonthlyEMI: 35000,
      foirPercentage: 49.1,
      status: "high"
    },

    riskFlags: [
      { severity: "high", message: "FOIR approaching 50% – limited repayment capacity." },
      { severity: "high", message: "Three EMI bounces in last 12 months – significant credit risk." },
      { severity: "high", message: "45% cash deposit share – income source verification needed." },
      { severity: "medium", message: "Declining ABB trend over 12 months – financial stress indicators." }
    ]
  },
  {
    id: "4",
    name: "Sneha Reddy",
    primaryAccount: {
      bank: "Axis Bank",
      accountNumber: "1XXX3456"
    },
    periodAnalyzed: {
      start: "2024-04-01",
      end: "2025-03-31"
    },
    uploadedDate: "2026-01-05",
    mode: "Net banking PDFs",

    monthlyData: [
      { month: "Apr 2024", abb: 180000, credits: 250000, debits: 220000, emiTotal: 45000 },
      { month: "May 2024", abb: 185000, credits: 255000, debits: 225000, emiTotal: 45000 },
      { month: "Jun 2024", abb: 190000, credits: 260000, debits: 228000, emiTotal: 45000 },
      { month: "Jul 2024", abb: 195000, credits: 265000, debits: 232000, emiTotal: 45000 },
      { month: "Aug 2024", abb: 200000, credits: 270000, debits: 235000, emiTotal: 45000 },
      { month: "Sep 2024", abb: 205000, credits: 275000, debits: 238000, emiTotal: 45000 },
      { month: "Oct 2024", abb: 210000, credits: 280000, debits: 242000, emiTotal: 45000 },
      { month: "Nov 2024", abb: 215000, credits: 285000, debits: 245000, emiTotal: 45000 },
      { month: "Dec 2024", abb: 220000, credits: 290000, debits: 248000, emiTotal: 45000 },
      { month: "Jan 2025", abb: 225000, credits: 295000, debits: 252000, emiTotal: 45000 },
      { month: "Feb 2025", abb: 230000, credits: 300000, debits: 255000, emiTotal: 45000 },
      { month: "Mar 2025", abb: 235000, credits: 305000, debits: 258000, emiTotal: 45000 }
    ],

    kpis: {
      avgBankBalance: 207500,
      avgMonthlyCredits: 277500,
      avgMonthlyDebits: 239833,
      avgMonthlyEMI: 45000,
      chequeReturns: 0,
      cashDepositsShare: 8
    },

    spendBreakdown: {
      emisAndLoans: 19,
      essentialLiving: 30,
      businessExpenses: 25,
      discretionary: 18,
      unexplainedTransfers: 8
    },

    emiObligations: [
      { id: "e1", lender: "Axis Bank", product: "Home Loan", type: "ECS", amount: 32000, debitDate: "5th", account: "Axis 1XXX3456" },
      { id: "e2", lender: "HDFC", product: "Car Loan", type: "NACH", amount: 13000, debitDate: "10th", account: "Axis 1XXX3456" }
    ],

    recurringTransactions: [
      { id: "r1", counterparty: "Global Tech Solutions", type: "Salary Credit", frequency: "1 credit", netFlow: 220000 },
      { id: "r2", counterparty: "Freelance Income", type: "Business Income", frequency: "2-3 credits", netFlow: 55000 },
      { id: "r3", counterparty: "Investment – Mutual Funds", type: "Investment", frequency: "1 txn", netFlow: -30000 }
    ],

    circularMovements: [],

    foir: {
      netMonthlyIncome: 277500,
      totalMonthlyEMI: 45000,
      foirPercentage: 16.2,
      status: "ok"
    },

    riskFlags: [
      { severity: "positive", message: "Low FOIR of 16.2% – excellent repayment capacity." },
      { severity: "positive", message: "Zero bounces and clean repayment history." },
      { severity: "positive", message: "Steady income growth with diversified sources." },
      { severity: "medium", message: "Freelance income component – verify sustainability." }
    ]
  }
];

export const getApplicantById = (id) => {
  return mockApplicants.find(a => a.id === id);
};

export const formatCurrency = (amount) => {
  if (amount >= 100000) {
    return `₹ ${(amount / 100000).toFixed(2)} Lakhs`;
  }
  return `₹ ${amount.toLocaleString('en-IN')}`;
};

export const formatCurrencyShort = (amount) => {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(0)}K`;
  }
  return `₹${amount}`;
};
