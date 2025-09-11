import { Expense, ExpenseFormData } from '@/types/expense';
import { LOCAL_STORAGE_KEY } from './constants';

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
};

export const getExpenses = (): Expense[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading expenses from localStorage:', error);
    return [];
  }
};

export const saveExpenses = (expenses: Expense[]): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(expenses));
  } catch (error) {
    console.error('Error saving expenses to localStorage:', error);
  }
};

export const addExpense = (formData: ExpenseFormData): Expense => {
  const expenses = getExpenses();
  const newExpense: Expense = {
    id: generateId(),
    amount: parseFloat(formData.amount),
    description: formData.description,
    category: formData.category,
    date: formData.date,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  const updatedExpenses = [newExpense, ...expenses];
  saveExpenses(updatedExpenses);
  return newExpense;
};

export const updateExpense = (id: string, formData: ExpenseFormData): Expense | null => {
  const expenses = getExpenses();
  const expenseIndex = expenses.findIndex(expense => expense.id === id);
  
  if (expenseIndex === -1) return null;
  
  const updatedExpense: Expense = {
    ...expenses[expenseIndex],
    amount: parseFloat(formData.amount),
    description: formData.description,
    category: formData.category,
    date: formData.date,
    updatedAt: new Date().toISOString(),
  };
  
  expenses[expenseIndex] = updatedExpense;
  saveExpenses(expenses);
  return updatedExpense;
};

export const deleteExpense = (id: string): boolean => {
  const expenses = getExpenses();
  const filteredExpenses = expenses.filter(expense => expense.id !== id);
  
  if (filteredExpenses.length === expenses.length) return false;
  
  saveExpenses(filteredExpenses);
  return true;
};

export const exportExpensesToCSV = (expenses: Expense[]): string => {
  const headers = ['Date', 'Description', 'Category', 'Amount'];
  const csvContent = [
    headers.join(','),
    ...expenses.map(expense => [
      expense.date,
      `"${expense.description.replace(/"/g, '""')}"`,
      expense.category,
      expense.amount.toFixed(2)
    ].join(','))
  ].join('\n');
  
  return csvContent;
};

export const downloadCSV = (csvContent: string, filename: string = 'expenses.csv'): void => {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};