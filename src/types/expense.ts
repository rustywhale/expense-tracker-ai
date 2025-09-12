export type ExpenseCategory = 
  | 'Food'
  | 'Transportation'
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Other';

export interface Expense {
  id: string;
  amount: number;
  description: string;
  category: ExpenseCategory;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseFormData {
  amount: string;
  description: string;
  category: ExpenseCategory;
  date: string;
}

export interface ExpenseFilters {
  category?: ExpenseCategory | 'All';
  startDate?: string;
  endDate?: string;
  searchTerm?: string;
}

export interface ExpenseSummary {
  totalSpending: number;
  monthlySpending: number;
  categoryBreakdown: Record<ExpenseCategory, number>;
  recentExpenses: Expense[];
}

export interface CategoryAnalytics {
  category: ExpenseCategory;
  totalAmount: number;
  percentage: number;
  transactionCount: number;
  averageAmount: number;
  monthlyTrend: number; // percentage change from previous month
  lastExpenseDate: string;
  color: string;
  icon: string;
}

export interface CategoryFilters {
  sortBy: 'amount' | 'percentage' | 'count' | 'average' | 'name';
  sortOrder: 'asc' | 'desc';
  dateRange: 'all' | 'thisMonth' | 'lastMonth' | 'last3Months' | 'last6Months' | 'thisYear' | 'custom';
  startDate?: string;
  endDate?: string;
  minAmount?: number;
  maxAmount?: number;
  showEmpty: boolean;
}

export interface CategoryComparison {
  category: ExpenseCategory;
  currentPeriod: number;
  previousPeriod: number;
  change: number;
  changePercentage: number;
}

export interface CategoryTimeSeriesData {
  date: string;
  [category: string]: string | number;
}

export interface CategoryInsights {
  topCategories: CategoryAnalytics[];
  categoryComparisons: CategoryComparison[];
  totalAnalyzed: number;
  timeSeriesData: CategoryTimeSeriesData[];
  averagePerCategory: number;
  insights: string[];
}