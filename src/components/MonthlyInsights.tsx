'use client';

import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Expense, ExpenseCategory } from '@/types/expense';

interface MonthlyInsightsProps {
  expenses: Expense[];
}

const CATEGORY_COLORS = {
  Food: '#ef4444',
  Transportation: '#10b981', 
  Entertainment: '#3b82f6',
  Shopping: '#f59e0b',
  Bills: '#8b5cf6',
  Other: '#6b7280'
};

const CATEGORY_EMOJIS = {
  Food: '🍔',
  Transportation: '🚗',
  Entertainment: '🎬',
  Shopping: '🛍️',
  Bills: '📄',
  Other: '📦'
};

export default function MonthlyInsights({ expenses }: MonthlyInsightsProps) {
  const monthlyData = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyExpenses = expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate.getMonth() === currentMonth && 
             expenseDate.getFullYear() === currentYear;
    });

    const categoryTotals = monthlyExpenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {} as Record<ExpenseCategory, number>);

    const totalSpent = Object.values(categoryTotals).reduce((sum, amount) => sum + amount, 0);

    const chartData = Object.entries(categoryTotals)
      .map(([category, amount]) => ({
        name: category,
        value: amount,
        color: CATEGORY_COLORS[category as ExpenseCategory]
      }))
      .sort((a, b) => b.value - a.value);

    const topCategories = chartData.slice(0, 3);

    // Calculate budget streak (mock data for now)
    const budgetStreak = 12;

    return {
      chartData,
      topCategories,
      totalSpent,
      budgetStreak
    };
  }, [expenses]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Monthly Insights</h1>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Donut Chart */}
          <div className="flex-1 flex flex-col items-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-dashed border-gray-300 pb-2">
              Monthly Insights
            </h2>
            
            <div className="relative w-80 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={monthlyData.chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={140}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {monthlyData.chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              
              {/* Center label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white px-4 py-2 rounded-lg shadow-md">
                  <span className="text-sm font-medium text-gray-600">Spending</span>
                </div>
              </div>
            </div>

            <div className="mt-4 text-right text-gray-600">
              <span className="italic">donut chart!</span>
            </div>
          </div>

          {/* Categories List */}
          <div className="flex-1 space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              Top 3!
              <span className="text-sm text-gray-500 ml-2">↓</span>
            </h3>
            
            <div className="space-y-4">
              {monthlyData.topCategories.map((category, index) => (
                <div key={category.name} className="flex items-center gap-4">
                  <div 
                    className="w-1 h-12 rounded"
                    style={{ backgroundColor: category.color }}
                  />
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">
                      {CATEGORY_EMOJIS[category.name as ExpenseCategory]}
                    </span>
                    <span className="text-lg font-medium text-gray-900">
                      {category.name}: ${category.value.toFixed(0)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Budget Streak */}
            <div className="mt-8">
              <div className="border-2 border-dashed border-gray-400 rounded-lg p-6 bg-gray-50">
                <h3 className="text-xl font-bold text-gray-900 text-center mb-4">
                  Budget Streak
                </h3>
                <div className="text-center">
                  <div className="text-6xl font-bold text-green-600 mb-2">
                    {monthlyData.budgetStreak}
                  </div>
                  <div className="text-lg text-gray-700">
                    days!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}