import { Expense } from '@/types/expense';
import { generateId } from './storage';

export const sampleExpenses: Expense[] = [
  {
    id: generateId(),
    amount: 45.67,
    description: 'Grocery shopping at Whole Foods',
    category: 'Food',
    date: '2024-01-15',
    createdAt: '2024-01-15T10:30:00.000Z',
    updatedAt: '2024-01-15T10:30:00.000Z',
  },
  {
    id: generateId(),
    amount: 12.50,
    description: 'Coffee at Starbucks',
    category: 'Food',
    date: '2024-01-14',
    createdAt: '2024-01-14T08:15:00.000Z',
    updatedAt: '2024-01-14T08:15:00.000Z',
  },
  {
    id: generateId(),
    amount: 35.00,
    description: 'Gas for car',
    category: 'Transportation',
    date: '2024-01-13',
    createdAt: '2024-01-13T16:45:00.000Z',
    updatedAt: '2024-01-13T16:45:00.000Z',
  },
  {
    id: generateId(),
    amount: 89.99,
    description: 'Monthly internet bill',
    category: 'Bills',
    date: '2024-01-12',
    createdAt: '2024-01-12T09:00:00.000Z',
    updatedAt: '2024-01-12T09:00:00.000Z',
  },
  {
    id: generateId(),
    amount: 25.75,
    description: 'Movie tickets',
    category: 'Entertainment',
    date: '2024-01-11',
    createdAt: '2024-01-11T19:30:00.000Z',
    updatedAt: '2024-01-11T19:30:00.000Z',
  },
  {
    id: generateId(),
    amount: 120.00,
    description: 'New running shoes',
    category: 'Shopping',
    date: '2024-01-10',
    createdAt: '2024-01-10T14:20:00.000Z',
    updatedAt: '2024-01-10T14:20:00.000Z',
  },
  {
    id: generateId(),
    amount: 18.30,
    description: 'Lunch with colleagues',
    category: 'Food',
    date: '2024-01-09',
    createdAt: '2024-01-09T12:30:00.000Z',
    updatedAt: '2024-01-09T12:30:00.000Z',
  },
  {
    id: generateId(),
    amount: 8.50,
    description: 'Bus fare',
    category: 'Transportation',
    date: '2024-01-08',
    createdAt: '2024-01-08T07:45:00.000Z',
    updatedAt: '2024-01-08T07:45:00.000Z',
  },
  {
    id: generateId(),
    amount: 67.89,
    description: 'Amazon purchase - books',
    category: 'Shopping',
    date: '2024-01-07',
    createdAt: '2024-01-07T20:15:00.000Z',
    updatedAt: '2024-01-07T20:15:00.000Z',
  },
  {
    id: generateId(),
    amount: 15.99,
    description: 'Netflix subscription',
    category: 'Entertainment',
    date: '2024-01-06',
    createdAt: '2024-01-06T00:01:00.000Z',
    updatedAt: '2024-01-06T00:01:00.000Z',
  },
  {
    id: generateId(),
    amount: 42.30,
    description: 'Dinner at Italian restaurant',
    category: 'Food',
    date: '2024-01-05',
    createdAt: '2024-01-05T19:45:00.000Z',
    updatedAt: '2024-01-05T19:45:00.000Z',
  },
  {
    id: generateId(),
    amount: 23.45,
    description: 'Office supplies',
    category: 'Other',
    date: '2024-01-04',
    createdAt: '2024-01-04T11:30:00.000Z',
    updatedAt: '2024-01-04T11:30:00.000Z',
  },
];

export const loadSampleData = () => {
  if (typeof window !== 'undefined') {
    const currentData = localStorage.getItem('expense-tracker-data');
    if (!currentData || JSON.parse(currentData).length === 0) {
      localStorage.setItem('expense-tracker-data', JSON.stringify(sampleExpenses));
    }
  }
};