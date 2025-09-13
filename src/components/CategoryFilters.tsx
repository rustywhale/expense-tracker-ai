'use client';

import { useState } from 'react';
import { CategoryFilters } from '@/types/expense';
import { Calendar, Filter, SortAsc, SortDesc, Eye, EyeOff, X } from 'lucide-react';

interface CategoryFiltersProps {
  filters: CategoryFilters;
  onFiltersChange: (filters: CategoryFilters) => void;
  totalCount: number;
  filteredCount: number;
}

export default function CategoryFiltersComponent({ 
  filters, 
  onFiltersChange, 
  totalCount, 
  filteredCount 
}: CategoryFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [tempFilters, setTempFilters] = useState(filters);

  const handleFilterChange = (key: keyof CategoryFilters, value: string | number | boolean | undefined) => {
    const updatedFilters = { ...tempFilters, [key]: value };
    setTempFilters(updatedFilters);
  };

  const applyFilters = () => {
    onFiltersChange(tempFilters);
    setIsExpanded(false);
  };

  const resetFilters = () => {
    const defaultFilters: CategoryFilters = {
      sortBy: 'amount',
      sortOrder: 'desc',
      dateRange: 'all',
      showEmpty: false
    };
    setTempFilters(defaultFilters);
    onFiltersChange(defaultFilters);
    setIsExpanded(false);
  };

  const hasActiveFilters = () => {
    return filters.dateRange !== 'all' || 
           filters.minAmount !== undefined || 
           filters.maxAmount !== undefined ||
           filters.showEmpty;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Category Analysis</h3>
          <div className="text-sm text-gray-500">
            Showing {filteredCount} of {totalCount} categories
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Quick Sort Toggle */}
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => onFiltersChange({ 
                ...filters, 
                sortBy: 'amount', 
                sortOrder: filters.sortOrder === 'desc' ? 'asc' : 'desc' 
              })}
              className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-white hover:shadow-sm rounded-md transition-all"
              title="Sort by amount"
            >
              {filters.sortOrder === 'desc' ? <SortDesc className="h-4 w-4" /> : <SortAsc className="h-4 w-4" />}
              <span className="ml-2 hidden sm:inline">Amount</span>
            </button>
          </div>

          {/* Show Empty Toggle */}
          <button
            onClick={() => onFiltersChange({ ...filters, showEmpty: !filters.showEmpty })}
            className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all ${
              filters.showEmpty 
                ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title={filters.showEmpty ? 'Hide empty categories' : 'Show empty categories'}
          >
            {filters.showEmpty ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            <span className="ml-2 hidden sm:inline">
              {filters.showEmpty ? 'Hide Empty' : 'Show Empty'}
            </span>
          </button>

          {/* Filter Toggle */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              hasActiveFilters() || isExpanded
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Filter className="h-4 w-4" />
            <span className="ml-2">Filters</span>
            {hasActiveFilters() && (
              <span className="ml-2 bg-white bg-opacity-20 rounded-full px-2 py-0.5 text-xs">
                Active
              </span>
            )}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Sort Options */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                value={tempFilters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value as CategoryFilters['sortBy'])}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="amount">Total Amount</option>
                <option value="percentage">Percentage</option>
                <option value="count">Transaction Count</option>
                <option value="average">Average Amount</option>
                <option value="name">Category Name</option>
              </select>
              <div className="mt-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="sortOrder"
                    value="desc"
                    checked={tempFilters.sortOrder === 'desc'}
                    onChange={(e) => handleFilterChange('sortOrder', e.target.value as 'desc')}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-600">Descending</span>
                </label>
                <label className="flex items-center mt-1">
                  <input
                    type="radio"
                    name="sortOrder"
                    value="asc"
                    checked={tempFilters.sortOrder === 'asc'}
                    onChange={(e) => handleFilterChange('sortOrder', e.target.value as 'asc')}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-600">Ascending</span>
                </label>
              </div>
            </div>

            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="h-4 w-4 inline mr-1" />
                Time Period
              </label>
              <select
                value={tempFilters.dateRange}
                onChange={(e) => handleFilterChange('dateRange', e.target.value as CategoryFilters['dateRange'])}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Time</option>
                <option value="thisMonth">This Month</option>
                <option value="lastMonth">Last Month</option>
                <option value="last3Months">Last 3 Months</option>
                <option value="last6Months">Last 6 Months</option>
                <option value="thisYear">This Year</option>
                <option value="custom">Custom Range</option>
              </select>
            </div>

            {/* Amount Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Amount Range</label>
              <div className="space-y-2">
                <input
                  type="number"
                  placeholder="Min amount"
                  value={tempFilters.minAmount || ''}
                  onChange={(e) => handleFilterChange('minAmount', e.target.value ? parseFloat(e.target.value) : undefined)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <input
                  type="number"
                  placeholder="Max amount"
                  value={tempFilters.maxAmount || ''}
                  onChange={(e) => handleFilterChange('maxAmount', e.target.value ? parseFloat(e.target.value) : undefined)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Custom Date Range */}
          {tempFilters.dateRange === 'custom' && (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <input
                  type="date"
                  value={tempFilters.startDate || ''}
                  onChange={(e) => handleFilterChange('startDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                <input
                  type="date"
                  value={tempFilters.endDate || ''}
                  onChange={(e) => handleFilterChange('endDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={resetFilters}
              className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <X className="h-4 w-4 mr-2" />
              Reset All
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsExpanded(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={applyFilters}
                className="px-6 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}