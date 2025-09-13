'use client';

import { useState, useEffect } from 'react';
import { Expense } from '@/types/expense';
import { getExpenses } from '@/lib/storage';
import { loadSampleData } from '@/lib/sampleData';
import CategoryAnalytics from '@/components/CategoryAnalytics';
import Navigation from '@/components/Navigation';

export default function CategoriesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeData = async () => {
      try {
        setIsLoading(true);
        loadSampleData();
        setExpenses(getExpenses());
      } catch (error) {
        console.error('Error loading expenses:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeData();
  }, []);

  const handleAddExpense = () => {
    // Navigate to expenses page to add new expense
    window.location.href = '/?tab=expenses&add=true';
  };

  const handleExport = () => {
    // Handle export functionality
    if (expenses.length === 0) {
      alert('No expenses to export');
      return;
    }

    const csvContent = expenses.map(expense => 
      `${expense.date},${expense.category},${expense.description},${expense.amount}`
    ).join('\n');
    
    const csvHeader = 'Date,Category,Description,Amount\n';
    const fullCsv = csvHeader + csvContent;
    
    const blob = new Blob([fullCsv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expense-categories-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        activeTab="categories"
        onTabChange={(tab) => {
          if (tab === 'dashboard') {
            window.location.href = '/';
          } else if (tab === 'expenses') {
            window.location.href = '/?tab=expenses';
          }
        }}
        onAddExpense={handleAddExpense}
        onExport={handleExport}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Category Analytics</h1>
              <p className="mt-2 text-sm text-gray-600">
                Comprehensive analysis of your spending patterns across categories
              </p>
            </div>
            <button
              onClick={handleAddExpense}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Expense
            </button>
          </div>

          {isLoading ? (
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="animate-pulse">
                    <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
                    <div className="space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : expenses.length > 0 ? (
            <CategoryAnalytics expenses={expenses} />
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
              <div className="text-gray-300 mb-6">
                <svg className="h-24 w-24 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 2.05v3.03c3.39.49 6 3.39 6 6.92 0 .9-.18 1.75-.48 2.54l2.6 1.53c.56-1.24.88-2.62.88-4.07 0-5.18-3.95-9.45-9-9.95zM12 19c-3.87 0-7-3.13-7-7 0-3.53 2.61-6.43 6-6.92V2.05c-5.06.5-9 4.76-9 9.95 0 5.52 4.47 10 9.99 10 1.45 0 2.83-.32 4.07-.88l-1.53-2.6c-.79.3-1.64.48-2.53.48z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Expense Data</h3>
              <p className="text-gray-600 mb-6">
                Start by adding some expenses to see comprehensive category analytics and insights.
              </p>
              <button
                onClick={handleAddExpense}
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Your First Expense
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}