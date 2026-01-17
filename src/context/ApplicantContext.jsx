import { createContext, useContext, useReducer } from 'react';
import { mockApplicants } from '../data/mockData';

const ApplicantContext = createContext(null);

const initialState = {
  applicants: mockApplicants,
  currentApplicant: mockApplicants[0],
  compareApplicants: [],
  filters: {
    dateRange: null,
    account: null
  }
};

const applicantReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CURRENT_APPLICANT':
      return {
        ...state,
        currentApplicant: state.applicants.find(a => a.id === action.payload) || state.applicants[0]
      };

    case 'ADD_APPLICANT': {
      const newApplicant = {
        ...action.payload,
        id: action.payload.id || Date.now().toString()
      };
      return {
        ...state,
        applicants: [...state.applicants, newApplicant]
      };
    }

    case 'UPDATE_APPLICANT':
      return {
        ...state,
        applicants: state.applicants.map(a =>
          a.id === action.payload.id ? { ...a, ...action.payload } : a
        ),
        currentApplicant: state.currentApplicant?.id === action.payload.id
          ? { ...state.currentApplicant, ...action.payload }
          : state.currentApplicant
      };

    case 'DELETE_APPLICANT':
      return {
        ...state,
        applicants: state.applicants.filter(a => a.id !== action.payload),
        currentApplicant: state.currentApplicant?.id === action.payload
          ? state.applicants.find(a => a.id !== action.payload) || null
          : state.currentApplicant
      };

    case 'ADD_EMI':
      return {
        ...state,
        applicants: state.applicants.map(a =>
          a.id === action.payload.applicantId
            ? {
              ...a,
              emiObligations: [...a.emiObligations, { ...action.payload.emi, id: Date.now().toString() }]
            }
            : a
        ),
        currentApplicant: state.currentApplicant?.id === action.payload.applicantId
          ? {
            ...state.currentApplicant,
            emiObligations: [...state.currentApplicant.emiObligations, { ...action.payload.emi, id: Date.now().toString() }]
          }
          : state.currentApplicant
      };

    case 'UPDATE_EMI':
      return {
        ...state,
        applicants: state.applicants.map(a =>
          a.id === action.payload.applicantId
            ? {
              ...a,
              emiObligations: a.emiObligations.map(e =>
                e.id === action.payload.emi.id ? action.payload.emi : e
              )
            }
            : a
        ),
        currentApplicant: state.currentApplicant?.id === action.payload.applicantId
          ? {
            ...state.currentApplicant,
            emiObligations: state.currentApplicant.emiObligations.map(e =>
              e.id === action.payload.emi.id ? action.payload.emi : e
            )
          }
          : state.currentApplicant
      };

    case 'DELETE_EMI':
      return {
        ...state,
        applicants: state.applicants.map(a =>
          a.id === action.payload.applicantId
            ? {
              ...a,
              emiObligations: a.emiObligations.filter(e => e.id !== action.payload.emiId)
            }
            : a
        ),
        currentApplicant: state.currentApplicant?.id === action.payload.applicantId
          ? {
            ...state.currentApplicant,
            emiObligations: state.currentApplicant.emiObligations.filter(e => e.id !== action.payload.emiId)
          }
          : state.currentApplicant
      };

    case 'SET_COMPARE_APPLICANTS':
      return {
        ...state,
        compareApplicants: action.payload
      };

    case 'SET_FILTERS':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload }
      };

    default:
      return state;
  }
};

export const ApplicantProvider = ({ children }) => {
  const [state, dispatch] = useReducer(applicantReducer, initialState);

  const setCurrentApplicant = (id) => {
    dispatch({ type: 'SET_CURRENT_APPLICANT', payload: id });
  };

  const addApplicant = (applicant) => {
    dispatch({ type: 'ADD_APPLICANT', payload: applicant });
  };

  const addApplicantFromPDF = (parsedData) => {
    // Analytics data is nested under parsedData.analytics
    const analytics = parsedData.analytics || {};

    // Generate ID upfront so we can return it
    const id = Date.now().toString();

    const applicant = {
      id,
      name: parsedData.accountHolder || 'Unknown',
      primaryAccount: {
        bank: parsedData.bank || 'Unknown Bank',
        accountNumber: parsedData.accountNumber || 'N/A'
      },
      periodAnalyzed: parsedData.period || { start: '', end: '' },
      uploadedDate: new Date().toISOString().split('T')[0],
      mode: 'PDF Upload',
      // Map analytics data to top level
      monthlyData: analytics.monthlyData || [],
      kpis: analytics.kpis || {
        avgBankBalance: 0,
        avgMonthlyCredits: 0,
        avgMonthlyDebits: 0,
        avgMonthlyEMI: 0,
        chequeReturns: 0,
        cashDepositsShare: 0
      },
      spendBreakdown: analytics.spendBreakdown || {
        emisAndLoans: 25,
        essentialLiving: 25,
        businessExpenses: 20,
        discretionary: 15,
        unexplainedTransfers: 15
      },
      emiObligations: analytics.emiObligations || [],
      recurringTransactions: analytics.recurringTransactions || [],
      circularMovements: analytics.circularMovements || [],
      foir: analytics.foir || {
        netMonthlyIncome: 0,
        totalMonthlyEMI: 0,
        foirPercentage: 0,
        status: 'ok'
      },
      riskFlags: analytics.riskFlags || [],
      rawTransactions: parsedData.transactions || []
    };
    dispatch({ type: 'ADD_APPLICANT', payload: applicant });
    return applicant;
  };

  const updateApplicant = (applicant) => {
    dispatch({ type: 'UPDATE_APPLICANT', payload: applicant });
  };

  const deleteApplicant = (id) => {
    dispatch({ type: 'DELETE_APPLICANT', payload: id });
  };

  const addEMI = (applicantId, emi) => {
    dispatch({ type: 'ADD_EMI', payload: { applicantId, emi } });
  };

  const updateEMI = (applicantId, emi) => {
    dispatch({ type: 'UPDATE_EMI', payload: { applicantId, emi } });
  };

  const deleteEMI = (applicantId, emiId) => {
    dispatch({ type: 'DELETE_EMI', payload: { applicantId, emiId } });
  };

  const setCompareApplicants = (ids) => {
    dispatch({ type: 'SET_COMPARE_APPLICANTS', payload: ids });
  };

  const setFilters = (filters) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  return (
    <ApplicantContext.Provider
      value={{
        ...state,
        setCurrentApplicant,
        addApplicant,
        addApplicantFromPDF,
        updateApplicant,
        deleteApplicant,
        addEMI,
        updateEMI,
        deleteEMI,
        setCompareApplicants,
        setFilters
      }}
    >
      {children}
    </ApplicantContext.Provider>
  );
};

export const useApplicant = () => {
  const context = useContext(ApplicantContext);
  if (!context) {
    throw new Error('useApplicant must be used within an ApplicantProvider');
  }
  return context;
};
