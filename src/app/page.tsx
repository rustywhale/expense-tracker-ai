'use client';

import { useState, useEffect } from 'react';
import { Expense } from '@/types/expense';
import { getExpenses, exportExpensesToCSV, downloadCSV } from '@/lib/storage';
import { loadSampleData } from '@/lib/sampleData';
import Navigation from '@/components/Navigation';
import Dashboard from '@/components/Dashboard';
import ExpenseForm from '@/components/ExpenseForm';
import ExpenseList from '@/components/ExpenseList';
import MonthlyInsights from '@/components/MonthlyInsights';

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'expenses' | 'categories' | 'insights'>('dashboard');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  useEffect(() => {
    loadSampleData();
    setExpenses(getExpenses());
  }, []);

  const handleExpenseUpdate = () => {
    setExpenses(getExpenses());
  };

  const handleExpenseSuccess = () => {
    handleExpenseUpdate();
    setShowAddForm(false);
    setEditingExpense(null);
  };

  const handleAddExpense = () => {
    setShowAddForm(true);
    setEditingExpense(null);
    setActiveTab('expenses');
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setShowAddForm(true);
    setActiveTab('expenses');
  };

  const handleExport = () => {
    if (expenses.length === 0) {
      alert('No expenses to export');
      return;
    }

    const csvContent = exportExpensesToCSV(expenses);
    const filename = `expenses-${new Date().toISOString().split('T')[0]}.csv`;
    downloadCSV(csvContent, filename);
  };

  const handleCancelForm = () => {
    setShowAddForm(false);
    setEditingExpense(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAddExpense={handleAddExpense}
        onExport={handleExport}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <button
                onClick={handleAddExpense}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Quick Add
              </button>
            </div>
            <Dashboard expenses={expenses} />
          </div>
        )}

        {activeTab === 'expenses' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900">Expenses</h1>
            </div>
            
            {(showAddForm || editingExpense) && (
              <ExpenseForm
                expense={editingExpense || undefined}
                onSuccess={handleExpenseSuccess}
                onCancel={handleCancelForm}
              />
            )}

            <ExpenseList
              expenses={expenses}
              onExpenseUpdate={handleExpenseUpdate}
              onEditExpense={handleEditExpense}
            />
          </div>
        )}

        {activeTab === 'insights' && (
          <MonthlyInsights expenses={expenses} />
        )}
      </main>
    </div>
  );
}
