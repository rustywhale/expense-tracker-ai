import { 
  Expense, 
  ExpenseCategory, 
  CategoryAnalytics, 
  CategoryFilters, 
  CategoryComparison, 
  CategoryTimeSeriesData,
  CategoryInsights 
} from '@/types/expense';
import { CATEGORY_COLORS, CATEGORY_ICONS, EXPENSE_CATEGORIES } from '@/lib/constants';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  subMonths, 
  startOfYear,
  endOfYear,
  isWithinInterval, 
  parseISO,
  eachMonthOfInterval,
  differenceInDays
} from 'date-fns';

/**
 * Get date range based on filter selection
 */
export const getDateRange = (dateRange: CategoryFilters['dateRange'], startDate?: string, endDate?: string) => {
  const now = new Date();
  
  switch (dateRange) {
    case 'thisMonth':
      return {
        start: startOfMonth(now),
        end: endOfMonth(now)
      };
    case 'lastMonth':
      const lastMonth = subMonths(now, 1);
      return {
        start: startOfMonth(lastMonth),
        end: endOfMonth(lastMonth)
      };
    case 'last3Months':
      return {
        start: startOfMonth(subMonths(now, 2)),
        end: endOfMonth(now)
      };
    case 'last6Months':
      return {
        start: startOfMonth(subMonths(now, 5)),
        end: endOfMonth(now)
      };
    case 'thisYear':
      return {
        start: startOfYear(now),
        end: endOfYear(now)
      };
    case 'custom':
      return {
        start: startDate ? parseISO(startDate) : startOfYear(now),
        end: endDate ? parseISO(endDate) : now
      };
    default:
      return null;
  }
};

/**
 * Filter expenses based on criteria
 */
export const filterExpensesByCategory = (
  expenses: Expense[], 
  filters: CategoryFilters
): Expense[] => {
  let filtered = [...expenses];
  
  // Filter by date range
  const dateRange = getDateRange(filters.dateRange, filters.startDate, filters.endDate);
  if (dateRange) {
    filtered = filtered.filter(expense => {
      const expenseDate = parseISO(expense.date);
      return isWithinInterval(expenseDate, dateRange);
    });
  }
  
  // Filter by amount range
  if (filters.minAmount !== undefined) {
    filtered = filtered.filter(expense => expense.amount >= filters.minAmount!);
  }
  
  if (filters.maxAmount !== undefined) {
    filtered = filtered.filter(expense => expense.amount <= filters.maxAmount!);
  }
  
  return filtered;
};

/**
 * Calculate category analytics from filtered expenses
 */
export const calculateCategoryAnalytics = (
  expenses: Expense[],
  filters: CategoryFilters
): CategoryAnalytics[] => {
  const filteredExpenses = filterExpensesByCategory(expenses, filters);
  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  // Get previous period for trend calculation
  const currentPeriodExpenses = filteredExpenses;
  const previousPeriodExpenses = getPreviousPeriodExpenses(expenses, filters);
  
  const categoryStats: Record<ExpenseCategory, CategoryAnalytics> = {} as Record<ExpenseCategory, CategoryAnalytics>;
  
  // Initialize all categories
  EXPENSE_CATEGORIES.forEach(category => {
    categoryStats[category] = {
      category,
      totalAmount: 0,
      percentage: 0,
      transactionCount: 0,
      averageAmount: 0,
      monthlyTrend: 0,
      lastExpenseDate: '',
      color: CATEGORY_COLORS[category],
      icon: CATEGORY_ICONS[category]
    };
  });
  
  // Calculate current period stats
  currentPeriodExpenses.forEach(expense => {
    const category = expense.category;
    categoryStats[category].totalAmount += expense.amount;
    categoryStats[category].transactionCount += 1;
    
    // Update last expense date
    if (!categoryStats[category].lastExpenseDate || 
        expense.date > categoryStats[category].lastExpenseDate) {
      categoryStats[category].lastExpenseDate = expense.date;
    }
  });
  
  // Calculate previous period totals for trend
  const previousPeriodTotals: Record<ExpenseCategory, number> = {} as Record<ExpenseCategory, number>;
  EXPENSE_CATEGORIES.forEach(category => {
    previousPeriodTotals[category] = 0;
  });
  
  previousPeriodExpenses.forEach(expense => {
    previousPeriodTotals[expense.category] += expense.amount;
  });
  
  // Calculate final analytics
  const analytics = EXPENSE_CATEGORIES.map(category => {
    const stats = categoryStats[category];
    const currentTotal = stats.totalAmount;
    const previousTotal = previousPeriodTotals[category];
    
    return {
      ...stats,
      percentage: totalAmount > 0 ? (currentTotal / totalAmount) * 100 : 0,
      averageAmount: stats.transactionCount > 0 ? currentTotal / stats.transactionCount : 0,
      monthlyTrend: previousTotal > 0 ? ((currentTotal - previousTotal) / previousTotal) * 100 : (currentTotal > 0 ? 100 : 0)
    };
  });
  
  // Filter out empty categories if requested
  const result = filters.showEmpty ? analytics : analytics.filter(cat => cat.totalAmount > 0);
  
  // Sort the results
  return sortCategoryAnalytics(result, filters);
};

/**
 * Get expenses from previous period for trend calculation
 */
const getPreviousPeriodExpenses = (expenses: Expense[], filters: CategoryFilters): Expense[] => {
  const currentRange = getDateRange(filters.dateRange, filters.startDate, filters.endDate);
  if (!currentRange) return [];
  
  const periodLength = differenceInDays(currentRange.end, currentRange.start);
  const previousStart = new Date(currentRange.start.getTime() - periodLength * 24 * 60 * 60 * 1000);
  const previousEnd = currentRange.start;
  
  return expenses.filter(expense => {
    const expenseDate = parseISO(expense.date);
    return isWithinInterval(expenseDate, { start: previousStart, end: previousEnd });
  });
};

/**
 * Sort category analytics based on filters
 */
export const sortCategoryAnalytics = (
  analytics: CategoryAnalytics[], 
  filters: CategoryFilters
): CategoryAnalytics[] => {
  const sorted = [...analytics].sort((a, b) => {
    let comparison = 0;
    
    switch (filters.sortBy) {
      case 'amount':
        comparison = a.totalAmount - b.totalAmount;
        break;
      case 'percentage':
        comparison = a.percentage - b.percentage;
        break;
      case 'count':
        comparison = a.transactionCount - b.transactionCount;
        break;
      case 'average':
        comparison = a.averageAmount - b.averageAmount;
        break;
      case 'name':
        comparison = a.category.localeCompare(b.category);
        break;
      default:
        comparison = a.totalAmount - b.totalAmount;
    }
    
    return filters.sortOrder === 'desc' ? -comparison : comparison;
  });
  
  return sorted;
};

/**
 * Calculate category comparisons between periods
 */
export const calculateCategoryComparisons = (
  expenses: Expense[],
  filters: CategoryFilters
): CategoryComparison[] => {
  const currentPeriodExpenses = filterExpensesByCategory(expenses, filters);
  const previousPeriodExpenses = getPreviousPeriodExpenses(expenses, filters);
  
  const currentTotals: Record<ExpenseCategory, number> = {} as Record<ExpenseCategory, number>;
  const previousTotals: Record<ExpenseCategory, number> = {} as Record<ExpenseCategory, number>;
  
  // Initialize
  EXPENSE_CATEGORIES.forEach(category => {
    currentTotals[category] = 0;
    previousTotals[category] = 0;
  });
  
  // Calculate current period
  currentPeriodExpenses.forEach(expense => {
    currentTotals[expense.category] += expense.amount;
  });
  
  // Calculate previous period
  previousPeriodExpenses.forEach(expense => {
    previousTotals[expense.category] += expense.amount;
  });
  
  return EXPENSE_CATEGORIES.map(category => {
    const current = currentTotals[category];
    const previous = previousTotals[category];
    const change = current - previous;
    const changePercentage = previous > 0 ? (change / previous) * 100 : (current > 0 ? 100 : 0);
    
    return {
      category,
      currentPeriod: current,
      previousPeriod: previous,
      change,
      changePercentage
    };
  });
};

/**
 * Generate time series data for category trends
 */
export const generateCategoryTimeSeriesData = (
  expenses: Expense[],
  filters: CategoryFilters
): CategoryTimeSeriesData[] => {
  const dateRange = getDateRange(filters.dateRange, filters.startDate, filters.endDate);
  if (!dateRange) return [];
  
  const months = eachMonthOfInterval({ start: dateRange.start, end: dateRange.end });
  
  return months.map(month => {
    const monthStart = startOfMonth(month);
    const monthEnd = endOfMonth(month);
    
    const monthExpenses = expenses.filter(expense => {
      const expenseDate = parseISO(expense.date);
      return isWithinInterval(expenseDate, { start: monthStart, end: monthEnd });
    });
    
    const categoryTotals: Record<string, string | number> = { date: format(month, 'MMM yyyy') };
    
    EXPENSE_CATEGORIES.forEach(category => {
      categoryTotals[category] = monthExpenses
        .filter(expense => expense.category === category)
        .reduce((sum, expense) => sum + expense.amount, 0);
    });
    
    return categoryTotals as CategoryTimeSeriesData;
  });
};

/**
 * Generate insights based on category analytics
 */
export const generateCategoryInsights = (
  analytics: CategoryAnalytics[],
  comparisons: CategoryComparison[]
): string[] => {
  const insights: string[] = [];
  
  if (analytics.length === 0) {
    insights.push("No expense data available for the selected period.");
    return insights;
  }
  
  const topCategory = analytics[0];
  
  // Top category insight
  if (topCategory.totalAmount > 0) {
    insights.push(`${topCategory.category} is your highest spending category, accounting for ${topCategory.percentage.toFixed(1)}% of total expenses.`);
  }
  
  // Growth insights
  const growingCategories = comparisons
    .filter(comp => comp.changePercentage > 20 && comp.currentPeriod > 0)
    .sort((a, b) => b.changePercentage - a.changePercentage);
  
  if (growingCategories.length > 0) {
    const fastestGrowing = growingCategories[0];
    insights.push(`${fastestGrowing.category} spending increased by ${fastestGrowing.changePercentage.toFixed(1)}% compared to the previous period.`);
  }
  
  // Declining insights
  const decliningCategories = comparisons
    .filter(comp => comp.changePercentage < -20 && comp.previousPeriod > 0)
    .sort((a, b) => a.changePercentage - b.changePercentage);
  
  if (decliningCategories.length > 0) {
    const fastestDeclining = decliningCategories[0];
    insights.push(`${fastestDeclining.category} spending decreased by ${Math.abs(fastestDeclining.changePercentage).toFixed(1)}% compared to the previous period.`);
  }
  
  // Transaction frequency insight
  const mostFrequent = analytics
    .filter(cat => cat.transactionCount > 0)
    .sort((a, b) => b.transactionCount - a.transactionCount)[0];
  
  if (mostFrequent) {
    insights.push(`You made ${mostFrequent.transactionCount} ${mostFrequent.category.toLowerCase()} transactions, making it your most frequent expense type.`);
  }
  
  // Average spending insight
  const highestAverage = analytics
    .filter(cat => cat.averageAmount > 0)
    .sort((a, b) => b.averageAmount - a.averageAmount)[0];
  
  if (highestAverage) {
    insights.push(`${highestAverage.category} has the highest average transaction amount at $${highestAverage.averageAmount.toFixed(2)} per expense.`);
  }
  
  return insights.slice(0, 4); // Limit to 4 insights
};

/**
 * Calculate comprehensive category insights
 */
export const calculateCategoryInsights = (
  expenses: Expense[],
  filters: CategoryFilters
): CategoryInsights => {
  const analytics = calculateCategoryAnalytics(expenses, filters);
  const comparisons = calculateCategoryComparisons(expenses, filters);
  const timeSeriesData = generateCategoryTimeSeriesData(expenses, filters);
  const filteredExpenses = filterExpensesByCategory(expenses, filters);
  
  const totalAnalyzed = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const activeCategories = analytics.filter(cat => cat.totalAmount > 0);
  const averagePerCategory = activeCategories.length > 0 
    ? totalAnalyzed / activeCategories.length 
    : 0;
  
  const insights = generateCategoryInsights(analytics, comparisons);
  
  return {
    topCategories: analytics,
    categoryComparisons: comparisons,
    totalAnalyzed,
    timeSeriesData,
    averagePerCategory,
    insights
  };
};

/**
 * Default category filters
 */
export const getDefaultCategoryFilters = (): CategoryFilters => ({
  sortBy: 'amount',
  sortOrder: 'desc',
  dateRange: 'all',
  showEmpty: false
});