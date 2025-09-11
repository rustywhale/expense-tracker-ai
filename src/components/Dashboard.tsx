'use client';

import { useMemo } from 'react';
import { Expense } from '@/types/expense';
import { calculateExpenseSummary, formatCurrency, formatDate } from '@/lib/utils';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '@/lib/constants';
import ExpenseCharts from '@/components/ExpenseCharts';
import { 
  DollarSign, 
  Calendar, 
  TrendingUp, 
  PieChart,
  Receipt,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

interface DashboardProps {
  expenses: Expense[];
}

export default function Dashboard({ expenses }: DashboardProps) {
  const summary = useMemo(() => calculateExpenseSummary(expenses), [expenses]);

  const topCategories = useMemo(() => {
    return Object.entries(summary.categoryBreakdown)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .filter(([, amount]) => amount > 0);
  }, [summary.categoryBreakdown]);

  const lastMonth = new Date(new Date().setMonth(new Date().getMonth() - 1))
    .toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const lastMonthExpenses = expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    const lastMonthStart = new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1);
    const lastMonthEnd = new Date(new Date().getFullYear(), new Date().getMonth(), 0);
    return expenseDate >= lastMonthStart && expenseDate <= lastMonthEnd;
  });

  const lastMonthTotal = lastMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const monthlyChange = lastMonthTotal > 0 
    ? ((summary.monthlySpending - lastMonthTotal) / lastMonthTotal) * 100 
    : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Spending</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(summary.totalSpending)}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <DollarSign className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-gray-500">
              Across {expenses.length} expense{expenses.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(summary.monthlySpending)}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            {monthlyChange !== 0 && (
              <>
                {monthlyChange > 0 ? (
                  <ArrowUpRight className="h-4 w-4 text-red-500 mr-1" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-green-500 mr-1" />
                )}
                <span className={`text-xs ${monthlyChange > 0 ? 'text-red-500' : 'text-green-500'}`}>
                  {Math.abs(monthlyChange).toFixed(1)}%
                </span>
                <span className="text-xs text-gray-500 ml-1">vs {lastMonth}</span>
              </>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average/Day</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(expenses.length > 0 ? summary.totalSpending / Math.max(expenses.length, 1) : 0)}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-gray-500">
              Daily average spending
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Categories</p>
              <p className="text-2xl font-bold text-gray-900">
                {Object.keys(summary.categoryBreakdown).filter(cat => summary.categoryBreakdown[cat as keyof typeof summary.categoryBreakdown] > 0).length}
              </p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <PieChart className="h-6 w-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-gray-500">
              Active categories
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Categories</h3>
          {topCategories.length > 0 ? (
            <div className="space-y-4">
              {topCategories.map(([category, amount]) => {
                const percentage = summary.totalSpending > 0 
                  ? (amount / summary.totalSpending) * 100 
                  : 0;
                
                return (
                  <div key={category} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs"
                        style={{ backgroundColor: CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS] }}
                      >
                        {CATEGORY_ICONS[category as keyof typeof CATEGORY_ICONS]}
                      </div>
                      <span className="text-sm font-medium text-gray-900">{category}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-gray-900">
                        {formatCurrency(amount)}
                      </div>
                      <div className="text-xs text-gray-500">
                        {percentage.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <PieChart className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No category data yet</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Expenses</h3>
          {summary.recentExpenses.length > 0 ? (
            <div className="space-y-3">
              {summary.recentExpenses.map((expense) => (
                <div key={expense.id} className="flex items-center justify-between py-2">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs"
                      style={{ backgroundColor: CATEGORY_COLORS[expense.category] }}
                    >
                      {CATEGORY_ICONS[expense.category]}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900 truncate max-w-32">
                        {expense.description}
                      </div>
                      <div className="text-xs text-gray-500">
                        {formatDate(expense.date)}
                      </div>
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-gray-900">
                    {formatCurrency(expense.amount)}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Receipt className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No recent expenses</p>
            </div>
          )}
        </div>
      </div>

      <ExpenseCharts expenses={expenses} />
    </div>
  );
}