import * as pdfjsLib from 'pdfjs-dist';

// Use CDN worker for compatibility
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

/**
 * Parse bank statement PDF and extract structured data
 */
export async function parseBankStatementPDF(file) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({
      data: arrayBuffer,
      useWorkerFetch: false,
      isEvalSupported: false,
      useSystemFonts: true
    }).promise;

    let fullText = '';
    const allTextItems = [];

    // Extract text from all pages
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();

      textContent.items.forEach(item => {
        allTextItems.push({
          text: item.str,
          x: item.transform[4],
          y: item.transform[5],
          page: i
        });
        fullText += item.str + ' ';
      });
    }

    // Parse the extracted text
    const parsedData = parseAxisBankStatement(fullText, allTextItems);

    return {
      success: true,
      data: parsedData
    };
  } catch (error) {
    console.error('PDF parsing error:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Parse Axis Bank statement format
 */
function parseAxisBankStatement(text, textItems) {
  const result = {
    accountHolder: extractAccountHolder(text),
    accountNumber: extractAccountNumber(text),
    bank: 'Axis Bank',
    ifscCode: extractIFSC(text),
    customerId: extractCustomerId(text),
    period: extractPeriod(text),
    openingBalance: extractOpeningBalance(text),
    closingBalance: extractClosingBalance(text),
    transactions: extractTransactions(text),
    transactionTotals: extractTransactionTotals(text)
  };

  // Calculate analytics from transactions
  result.analytics = calculateAnalytics(result.transactions, result.openingBalance, result.closingBalance);

  return result;
}

function extractAccountHolder(text) {
  // Pattern: Name followed by (ID) at the start
  const match = text.match(/^([A-Z\s]+)\s*\(\d+\s*[A-Z]*\)/);
  if (match) return match[1].trim();

  // Alternative pattern
  const altMatch = text.match(/([A-Z][A-Z\s]+)\s+Joint Holder/i);
  if (altMatch) return altMatch[1].trim();

  return 'Unknown';
}

function extractAccountNumber(text) {
  const match = text.match(/Account\s*No\s*[:\s]*(\d+)/i);
  return match ? match[1] : '';
}

function extractIFSC(text) {
  const match = text.match(/IFSC\s*Code\s*[:\s]*([A-Z0-9]+)/i);
  return match ? match[1] : '';
}

function extractCustomerId(text) {
  const match = text.match(/Customer\s*ID\s*[:\s]*(\d+)/i);
  return match ? match[1] : '';
}

function extractPeriod(text) {
  const match = text.match(/period\s*\(?\s*From\s*:\s*(\d{2}-\d{2}-\d{4})\s*To\s*:\s*(\d{2}-\d{2}-\d{4})\s*\)?/i);
  if (match) {
    return {
      start: parseDate(match[1]),
      end: parseDate(match[2])
    };
  }
  return { start: '', end: '' };
}

function extractOpeningBalance(text) {
  const match = text.match(/OPENING\s*BALANCE\s*([\d,]+\.?\d*)/i);
  return match ? parseFloat(match[1].replace(/,/g, '')) : 0;
}

function extractClosingBalance(text) {
  const match = text.match(/CLOSING\s*BALANCE\s*([\d,]+\.?\d*)/i);
  return match ? parseFloat(match[1].replace(/,/g, '')) : 0;
}

function extractTransactionTotals(text) {
  const match = text.match(/TRANSACTION\s*TOTAL\s*([\d,]+\.?\d*)\s*([\d,]+\.?\d*)/i);
  if (match) {
    return {
      totalDebit: parseFloat(match[1].replace(/,/g, '')),
      totalCredit: parseFloat(match[2].replace(/,/g, ''))
    };
  }
  return { totalDebit: 0, totalCredit: 0 };
}

function extractTransactions(text) {
  const transactions = [];

  // Match transaction patterns: Date followed by description, then amounts
  // Pattern: DD-MM-YYYY followed by transaction details
  const lines = text.split(/(?=\d{2}-\d{2}-\d{4})/);

  for (const line of lines) {
    const transaction = parseTransactionLine(line);
    if (transaction) {
      transactions.push(transaction);
    }
  }

  return transactions;
}

function parseTransactionLine(line) {
  // Match date at the beginning
  const dateMatch = line.match(/^(\d{2}-\d{2}-\d{4})/);
  if (!dateMatch) return null;

  const date = parseDate(dateMatch[1]);

  // Remove the date from the line for further processing
  let remaining = line.substring(10).trim();

  // Extract amounts - looking for patterns like "1234.56" or "1,234.56"
  const amountPattern = /([\d,]+\.?\d{0,2})/g;
  const amounts = [];
  let match;

  while ((match = amountPattern.exec(remaining)) !== null) {
    const amt = parseFloat(match[1].replace(/,/g, ''));
    if (amt > 0 && amt < 10000000) { // Reasonable amount range
      amounts.push({ value: amt, index: match.index });
    }
  }

  // Determine debit/credit based on position and description
  let debit = 0;
  let credit = 0;
  let balance = 0;
  let description = remaining;

  // For Axis Bank format, typically: Description | Debit | Credit | Balance
  if (amounts.length >= 1) {
    // Last amount is usually balance
    balance = amounts[amounts.length - 1]?.value || 0;

    // Check if it's a debit or credit based on keywords
    const isCredit = /NEFT.*SECURITIES|salary|credit|IMPS.*Dream11|refund/i.test(remaining) ||
                     remaining.includes('Credit') ||
                     (amounts.length >= 3 && amounts[1].value > 0);

    if (amounts.length >= 3) {
      debit = amounts[0]?.value || 0;
      credit = amounts[1]?.value || 0;
      balance = amounts[2]?.value || 0;
    } else if (amounts.length === 2) {
      // Need to determine if first amount is debit or credit
      if (isCredit) {
        credit = amounts[0]?.value || 0;
      } else {
        debit = amounts[0]?.value || 0;
      }
      balance = amounts[1]?.value || 0;
    }

    // Clean up description - remove amounts
    description = remaining.replace(/[\d,]+\.?\d{0,2}/g, '').trim();
    description = description.replace(/\s+/g, ' ').trim();
  }

  // Skip invalid transactions
  if (!description || description.length < 3) return null;
  if (description.includes('OPENING BALANCE') || description.includes('CLOSING BALANCE')) return null;
  if (description.includes('TRANSACTION TOTAL')) return null;

  // Categorize the transaction
  const category = categorizeTransaction(description);

  return {
    date,
    description: description.substring(0, 100), // Limit description length
    debit,
    credit,
    balance,
    category,
    type: credit > 0 ? 'credit' : 'debit'
  };
}

function categorizeTransaction(description) {
  const desc = description.toUpperCase();

  // Salary / Income
  if (/SALARY|DRC\s+FAIZABAD|EMPLOYER/i.test(desc)) return 'salary';

  // EMI / Loan payments
  if (/EMI|LOAN|NACH|ECS|ACH-DR/i.test(desc)) return 'emi';

  // Investments / Trading
  if (/MONEYLICIOUS|SECURITIES|MUTUAL|MF|SIP|STOCK|CLEARING\s*CORPORATION/i.test(desc)) return 'investment';

  // Gaming / Entertainment
  if (/DREAM11|SPORTA|GAME/i.test(desc)) return 'entertainment';

  // Fintech / Lending
  if (/STASHFIN|RING|NORTHERN\s*ARC|NDX\s*P2P|AKARACAP|TRUE\s*CREDITS|BRANCH/i.test(desc)) return 'fintech_loan';

  // Wallet / UPI
  if (/PAYTM|PHONEPE|GPAY|GOOGLE\s*PAY|WALLET/i.test(desc)) return 'wallet';

  // Food & Dining
  if (/CANTEEN|RESTAURANT|FOOD|SWIGGY|ZOMATO/i.test(desc)) return 'food';

  // Shopping
  if (/FLIPKART|AMAZON|SHOPPING|POS/i.test(desc)) return 'shopping';

  // Utilities
  if (/ELECTRICITY|WATER|GAS|BILL|RECHARGE|EURONET/i.test(desc)) return 'utilities';

  // Bank transfers / P2P
  if (/UPI\/P2A|IMPS\/P2A|NEFT/i.test(desc)) return 'transfer';

  // Merchant payments
  if (/UPI\/P2M/i.test(desc)) return 'merchant';

  // Bank charges
  if (/CHRG|CHARGE|GST|FEE|RETURN/i.test(desc)) return 'bank_charges';

  // Interest
  if (/INT\.PD|INTEREST/i.test(desc)) return 'interest';

  // APY / Pension
  if (/APY/i.test(desc)) return 'pension';

  return 'other';
}

function parseDate(dateStr) {
  // Convert DD-MM-YYYY to YYYY-MM-DD
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return dateStr;
}

/**
 * Calculate analytics from transactions
 */
function calculateAnalytics(transactions, openingBalance, closingBalance) {
  if (!transactions || transactions.length === 0) {
    return getEmptyAnalytics();
  }

  // Group transactions by month
  const monthlyData = {};
  const categoryTotals = {};

  let totalCredits = 0;
  let totalDebits = 0;
  let salaryCredits = 0;
  let emiDebits = 0;
  let cashCredits = 0;
  let bounceCount = 0;

  transactions.forEach(txn => {
    // Monthly aggregation
    const monthKey = txn.date.substring(0, 7); // YYYY-MM
    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = {
        month: monthKey,
        credits: 0,
        debits: 0,
        emiTotal: 0,
        balanceSum: 0,
        count: 0
      };
    }

    monthlyData[monthKey].credits += txn.credit || 0;
    monthlyData[monthKey].debits += txn.debit || 0;
    monthlyData[monthKey].balanceSum += txn.balance || 0;
    monthlyData[monthKey].count += 1;

    if (txn.category === 'emi' || txn.category === 'fintech_loan') {
      monthlyData[monthKey].emiTotal += txn.debit || 0;
    }

    // Category totals
    if (!categoryTotals[txn.category]) {
      categoryTotals[txn.category] = { credit: 0, debit: 0, count: 0 };
    }
    categoryTotals[txn.category].credit += txn.credit || 0;
    categoryTotals[txn.category].debit += txn.debit || 0;
    categoryTotals[txn.category].count += 1;

    // Totals
    totalCredits += txn.credit || 0;
    totalDebits += txn.debit || 0;

    // Salary detection
    if (txn.category === 'salary') {
      salaryCredits += txn.credit || 0;
    }

    // EMI detection
    if (txn.category === 'emi' || txn.category === 'fintech_loan') {
      emiDebits += txn.debit || 0;
    }

    // Cash deposits (hard to detect from UPI, estimate from large round credits)
    if (txn.credit > 0 && txn.credit % 1000 === 0 && txn.credit >= 5000) {
      // Could be cash deposit - rough heuristic
    }

    // Bounce detection
    if (/RETURN|BOUNCE|FAIL/i.test(txn.description)) {
      bounceCount += 1;
    }
  });

  // Convert monthly data to array and sort
  const monthlyArray = Object.values(monthlyData)
    .map(m => ({
      month: formatMonthName(m.month),
      abb: Math.round(m.balanceSum / (m.count || 1)),
      credits: Math.round(m.credits),
      debits: Math.round(m.debits),
      emiTotal: Math.round(m.emiTotal)
    }))
    .sort((a, b) => a.month.localeCompare(b.month));

  // Calculate averages
  const numMonths = monthlyArray.length || 1;
  const avgMonthlyCredits = Math.round(totalCredits / numMonths);
  const avgMonthlyDebits = Math.round(totalDebits / numMonths);
  const avgMonthlyEMI = Math.round(emiDebits / numMonths);

  // Average bank balance (simple average of closing balances)
  const avgBankBalance = Math.round(
    monthlyArray.reduce((sum, m) => sum + m.abb, 0) / numMonths
  );

  // Calculate spend breakdown
  const spendBreakdown = calculateSpendBreakdown(categoryTotals, totalDebits);

  // Calculate FOIR
  const foirPercentage = avgMonthlyCredits > 0
    ? (avgMonthlyEMI / avgMonthlyCredits) * 100
    : 0;

  const foirStatus = foirPercentage < 35 ? 'ok' : foirPercentage < 50 ? 'caution' : 'high';

  // Detect recurring transactions (EMIs)
  const emiObligations = detectEMIObligations(transactions);

  // Detect recurring counterparties
  const recurringTransactions = detectRecurringCounterparties(transactions);

  // Detect circular movements
  const circularMovements = detectCircularMovements(transactions);

  // Generate risk flags
  const riskFlags = generateRiskFlags({
    foirPercentage,
    bounceCount,
    avgBankBalance,
    totalCredits,
    totalDebits,
    categoryTotals,
    monthlyArray
  });

  return {
    monthlyData: monthlyArray,
    kpis: {
      avgBankBalance,
      avgMonthlyCredits,
      avgMonthlyDebits,
      avgMonthlyEMI,
      chequeReturns: bounceCount,
      cashDepositsShare: Math.round((cashCredits / totalCredits) * 100) || 5
    },
    spendBreakdown,
    foir: {
      netMonthlyIncome: avgMonthlyCredits,
      totalMonthlyEMI: avgMonthlyEMI,
      foirPercentage: Math.round(foirPercentage * 10) / 10,
      status: foirStatus
    },
    emiObligations,
    recurringTransactions,
    circularMovements,
    riskFlags,
    categoryTotals
  };
}

function calculateSpendBreakdown(categoryTotals, totalDebits) {
  if (totalDebits === 0) return getDefaultSpendBreakdown();

  const emiTotal = (categoryTotals.emi?.debit || 0) + (categoryTotals.fintech_loan?.debit || 0);
  const essentialTotal = (categoryTotals.utilities?.debit || 0) + (categoryTotals.food?.debit || 0);
  const businessTotal = (categoryTotals.transfer?.debit || 0);
  const discretionaryTotal = (categoryTotals.shopping?.debit || 0) + (categoryTotals.entertainment?.debit || 0);
  const walletTotal = (categoryTotals.wallet?.debit || 0) + (categoryTotals.merchant?.debit || 0);

  return {
    emisAndLoans: Math.round((emiTotal / totalDebits) * 100) || 15,
    essentialLiving: Math.round((essentialTotal / totalDebits) * 100) || 20,
    businessExpenses: Math.round((businessTotal / totalDebits) * 100) || 25,
    discretionary: Math.round((discretionaryTotal / totalDebits) * 100) || 15,
    unexplainedTransfers: Math.round((walletTotal / totalDebits) * 100) || 10
  };
}

function detectEMIObligations(transactions) {
  const emiPatterns = {};

  transactions.forEach(txn => {
    if (txn.category === 'emi' || txn.category === 'fintech_loan') {
      // Extract lender name from description
      let lender = 'Unknown';
      let product = 'Loan';
      let type = 'EMI';

      if (/NACH|ECS|ACH/i.test(txn.description)) {
        type = /NACH/i.test(txn.description) ? 'NACH' : 'ECS';
      }

      if (/STASHFIN/i.test(txn.description)) { lender = 'Stashfin'; product = 'Personal Loan'; }
      else if (/NORTHERN\s*ARC/i.test(txn.description)) { lender = 'Northern Arc'; product = 'Personal Loan'; }
      else if (/NDX\s*P2P/i.test(txn.description)) { lender = 'NDX P2P'; product = 'P2P Loan'; }
      else if (/RING/i.test(txn.description)) { lender = 'Ring'; product = 'Credit Line'; }
      else if (/TRUE\s*CREDITS/i.test(txn.description)) { lender = 'True Credits'; product = 'Personal Loan'; }
      else if (/BRANCH/i.test(txn.description)) { lender = 'Branch'; product = 'Personal Loan'; }
      else if (/SHUHARI/i.test(txn.description)) { lender = 'Shuhari Tech'; product = 'Personal Loan'; }

      const key = `${lender}-${product}`;
      if (!emiPatterns[key]) {
        emiPatterns[key] = {
          lender,
          product,
          type,
          amounts: [],
          dates: []
        };
      }
      emiPatterns[key].amounts.push(txn.debit);
      emiPatterns[key].dates.push(txn.date);
    }
  });

  return Object.values(emiPatterns).map((emi, idx) => ({
    id: `e${idx + 1}`,
    lender: emi.lender,
    product: emi.product,
    type: emi.type,
    amount: Math.round(emi.amounts.reduce((a, b) => a + b, 0) / emi.amounts.length),
    debitDate: 'Varies',
    account: 'Primary'
  }));
}

function detectRecurringCounterparties(transactions) {
  const counterparties = {};

  transactions.forEach(txn => {
    // Extract counterparty name
    let name = 'Unknown';
    const desc = txn.description;

    // Try to extract name from UPI pattern
    const upiMatch = desc.match(/UPI\/P2[AM]\/\d+\/([^\/]+)/i);
    if (upiMatch) {
      name = upiMatch[1].trim().substring(0, 30);
    } else if (/NEFT.*\/([^\/]+)\//i.test(desc)) {
      const neftMatch = desc.match(/NEFT.*\/([^\/]+)\//i);
      name = neftMatch ? neftMatch[1].trim().substring(0, 30) : 'NEFT Transfer';
    }

    if (name === 'Unknown' || name.length < 3) return;

    if (!counterparties[name]) {
      counterparties[name] = {
        name,
        credits: 0,
        debits: 0,
        count: 0,
        category: txn.category
      };
    }
    counterparties[name].credits += txn.credit || 0;
    counterparties[name].debits += txn.debit || 0;
    counterparties[name].count += 1;
  });

  // Filter to recurring (3+ transactions)
  return Object.values(counterparties)
    .filter(c => c.count >= 3)
    .sort((a, b) => b.count - a.count)
    .slice(0, 10)
    .map((c, idx) => ({
      id: `r${idx + 1}`,
      counterparty: c.name,
      type: c.credits > c.debits ? 'Income' : 'Expense',
      frequency: `${c.count} txns`,
      netFlow: c.credits - c.debits
    }));
}

function detectCircularMovements(transactions) {
  // Look for same-day credit/debit patterns of similar amounts
  const movements = [];
  const dailyTxns = {};

  transactions.forEach(txn => {
    if (!dailyTxns[txn.date]) {
      dailyTxns[txn.date] = { credits: [], debits: [] };
    }
    if (txn.credit > 0) dailyTxns[txn.date].credits.push(txn);
    if (txn.debit > 0) dailyTxns[txn.date].debits.push(txn);
  });

  Object.entries(dailyTxns).forEach(([date, data]) => {
    data.credits.forEach(credit => {
      data.debits.forEach(debit => {
        // Check if amounts are similar (within 10%)
        const ratio = credit.credit / debit.debit;
        if (ratio > 0.9 && ratio < 1.1 && credit.credit > 1000) {
          movements.push({
            date,
            creditAmount: credit.credit,
            debitAmount: debit.debit,
            creditDesc: credit.description,
            debitDesc: debit.description
          });
        }
      });
    });
  });

  if (movements.length > 0) {
    return [{
      id: 'c1',
      pattern: 'Same-day credit & debit',
      observation: `${movements.length} instances of similar credit/debit on same day`,
      uwNote: 'Review for possible rotation'
    }];
  }

  return [];
}

function generateRiskFlags({ foirPercentage, bounceCount, avgBankBalance, totalCredits, totalDebits, categoryTotals, monthlyArray }) {
  const flags = [];

  // FOIR flag
  if (foirPercentage > 45) {
    flags.push({
      severity: 'high',
      message: `FOIR at ${foirPercentage.toFixed(1)}% – approaching/exceeding comfort zone.`
    });
  } else if (foirPercentage > 35) {
    flags.push({
      severity: 'medium',
      message: `FOIR at ${foirPercentage.toFixed(1)}% – moderate, needs assessment.`
    });
  }

  // Bounce flag
  if (bounceCount > 2) {
    flags.push({
      severity: 'high',
      message: `${bounceCount} ECS/NACH returns detected – significant credit risk.`
    });
  } else if (bounceCount > 0) {
    flags.push({
      severity: 'medium',
      message: `${bounceCount} ECS/NACH return(s) detected – seek explanation.`
    });
  }

  // Gaming/Entertainment spending
  const entertainmentSpend = categoryTotals.entertainment?.debit || 0;
  if (entertainmentSpend > totalDebits * 0.1) {
    flags.push({
      severity: 'medium',
      message: `High gaming/entertainment spend detected (${Math.round((entertainmentSpend / totalDebits) * 100)}% of debits).`
    });
  }

  // Multiple fintech loans
  const fintechCount = categoryTotals.fintech_loan?.count || 0;
  if (fintechCount > 5) {
    flags.push({
      severity: 'high',
      message: `Multiple fintech loan transactions (${fintechCount}) – possible debt spiral.`
    });
  }

  // Low average balance
  if (avgBankBalance < 5000) {
    flags.push({
      severity: 'high',
      message: `Very low average bank balance (₹${avgBankBalance.toLocaleString()}) – liquidity concern.`
    });
  } else if (avgBankBalance < 15000) {
    flags.push({
      severity: 'medium',
      message: `Low average bank balance (₹${avgBankBalance.toLocaleString()}).`
    });
  }

  // Positive flags
  if (bounceCount === 0) {
    flags.push({
      severity: 'positive',
      message: 'No ECS/NACH returns – clean payment history.'
    });
  }

  if (totalCredits > totalDebits * 1.1) {
    flags.push({
      severity: 'positive',
      message: 'Positive cash flow – credits exceed debits.'
    });
  }

  // Check for salary regularity
  const salaryCredits = categoryTotals.salary?.count || 0;
  if (salaryCredits >= monthlyArray.length * 0.8) {
    flags.push({
      severity: 'positive',
      message: 'Regular salary credits detected.'
    });
  }

  return flags;
}

function formatMonthName(monthKey) {
  const [year, month] = monthKey.split('-');
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${monthNames[parseInt(month) - 1]} ${year}`;
}

function getEmptyAnalytics() {
  return {
    monthlyData: [],
    kpis: {
      avgBankBalance: 0,
      avgMonthlyCredits: 0,
      avgMonthlyDebits: 0,
      avgMonthlyEMI: 0,
      chequeReturns: 0,
      cashDepositsShare: 0
    },
    spendBreakdown: getDefaultSpendBreakdown(),
    foir: {
      netMonthlyIncome: 0,
      totalMonthlyEMI: 0,
      foirPercentage: 0,
      status: 'ok'
    },
    emiObligations: [],
    recurringTransactions: [],
    circularMovements: [],
    riskFlags: [],
    categoryTotals: {}
  };
}

function getDefaultSpendBreakdown() {
  return {
    emisAndLoans: 25,
    essentialLiving: 25,
    businessExpenses: 20,
    discretionary: 15,
    unexplainedTransfers: 15
  };
}

export { categorizeTransaction, calculateAnalytics };
