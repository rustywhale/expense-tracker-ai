'use client';

import { useState, useMemo } from 'react';
import { Expense, CategoryFilters, CategoryAnalytics as CategoryAnalyticsType } from '@/types/expense';
import { 
  calculateCategoryInsights, 
  getDefaultCategoryFilters 
} from '@/lib/categoryAnalytics';
import { formatCurrency } from '@/lib/utils';
import CategoryFiltersComponent from './CategoryFilters';
import CategoryCharts from './CategoryCharts';
import { 
  DollarSign, 
  Hash, 
  Target, 
  AlertCircle,
  Info,
  ArrowUpRight,
  ArrowDownRight,
  Minus
} from 'lucide-react';

interface CategoryAnalyticsProps {
  expenses: Expense[];
}

export default function CategoryAnalytics({ expenses }: CategoryAnalyticsProps) {
  const [filters, setFilters] = useState<CategoryFilters>(getDefaultCategoryFilters());
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Calculate insights based on current filters
  const insights = useMemo(() => {
    setIsLoading(true);
    const result = calculateCategoryInsights(expenses, filters);
    setIsLoading(false);
    return result;
  }, [expenses, filters]);

  const handleFiltersChange = (newFilters: CategoryFilters) => {
    setFilters(newFilters);
  };

  const handleCategorySelect = (category: string | null) => {
    setSelectedCategory(category);
  };

  const getTrendIcon = (trend: number) => {
    if (trend > 5) return <ArrowUpRight className="h-4 w-4 text-red-500" />;
    if (trend < -5) return <ArrowDownRight className="h-4 w-4 text-green-500" />;
    return <Minus className="h-4 w-4 text-gray-400" />;
  };

  const getTrendColor = (trend: number) => {
    if (trend > 5) return 'text-red-600 bg-red-50';
    if (trend < -5) return 'text-green-600 bg-green-50';
    return 'text-gray-600 bg-gray-50';
  };

  const activeCategories = insights.topCategories.filter((cat: CategoryAnalyticsType) => cat.totalAmount > 0);
  const topCategory = activeCategories[0];

  return (
    <div className="space-y-8">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Analyzed</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(insights.totalAnalyzed)}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <DollarSign className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-gray-500">
              Across {activeCategories.length} active categories
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Top Category</p>
              <p className="text-lg font-bold text-gray-900 truncate">
                {topCategory ? topCategory.category : 'None'}
              </p>
            </div>
            <div 
              className="p-3 rounded-full text-white text-xl"
              style={{ backgroundColor: topCategory?.color || '#6b7280' }}
            >
              {topCategory ? topCategory.icon : '📊'}
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-gray-500">
              {topCategory ? `${topCategory.percentage.toFixed(1)}% of total` : 'No data'}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average/Category</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(insights.averagePerCategory)}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Target className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-gray-500">
              Spending distribution
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Transactions</p>
              <p className="text-2xl font-bold text-gray-900">
                {activeCategories.reduce((sum, cat) => sum + cat.transactionCount, 0)}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <Hash className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-xs text-gray-500">
              Expense entries analyzed
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <CategoryFiltersComponent
        filters={filters}
        onFiltersChange={handleFiltersChange}
        totalCount={insights.topCategories.length}
        filteredCount={filters.showEmpty ? insights.topCategories.length : activeCategories.length}
      />

      {/* Insights Panel */}
      {insights.insights.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center mb-4">
            <Info className="h-5 w-5 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold text-gray-900">Key Insights</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {insights.insights.map((insight, index) => (
              <div key={index} className="p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">{insight}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category Details Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Category Breakdown</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Amount
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Percentage
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Transactions
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Amount
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Monthly Trend
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {(filters.showEmpty ? insights.topCategories : activeCategories).map((category) => (
                <tr 
                  key={category.category}
                  className={`hover:bg-gray-50 cursor-pointer transition-colors ${
                    selectedCategory === category.category ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => handleCategorySelect(
                    selectedCategory === category.category ? null : category.category
                  )}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div 
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm mr-3"
                        style={{ backgroundColor: category.color }}
                      >
                        {category.icon}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {category.category}
                        </div>
                        {category.lastExpenseDate && (
                          <div className="text-xs text-gray-500">
                            Last: {new Date(category.lastExpenseDate).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-gray-900">
                    {formatCurrency(category.totalAmount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="h-2 rounded-full" 
                          style={{ 
                            width: `${category.percentage}%`,
                            backgroundColor: category.color 
                          }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-900">
                        {category.percentage.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                    {category.transactionCount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-900">
                    {formatCurrency(category.averageAmount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTrendColor(category.monthlyTrend)}`}>
                      {getTrendIcon(category.monthlyTrend)}
                      <span className="ml-1">
                        {Math.abs(category.monthlyTrend).toFixed(1)}%
                      </span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {activeCategories.length === 0 && (
          <div className="px-6 py-12 text-center">
            <AlertCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Categories Found</h3>
            <p className="text-gray-500">
              No expense categories match your current filters. Try adjusting your filter criteria.
            </p>
          </div>
        )}
      </div>

      {/* Charts Section */}
      <CategoryCharts insights={insights} isLoading={isLoading} />

      {/* Selected Category Details */}
      {selectedCategory && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">
              {selectedCategory} Category Details
            </h3>
            <button
              onClick={() => setSelectedCategory(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              <AlertCircle className="h-5 w-5" />
            </button>
          </div>
          
          {(() => {
            const categoryData = insights.topCategories.find(cat => cat.category === selectedCategory);
            const categoryComparison = insights.categoryComparisons.find(comp => comp.category === selectedCategory);
            
            if (!categoryData) return null;
            
            return (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">Current Period</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">Total Spent</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {formatCurrency(categoryData.totalAmount)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Transactions</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {categoryData.transactionCount}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Average Amount</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {formatCurrency(categoryData.averageAmount)}
                      </p>
                    </div>
                  </div>
                </div>
                
                {categoryComparison && (
                  <div className="space-y-4">
                    <h4 className="font-medium text-gray-900">Previous Period</h4>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-600">Total Spent</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {formatCurrency(categoryComparison.previousPeriod)}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Change</p>
                        <p className={`text-lg font-semibold ${
                          categoryComparison.change > 0 ? 'text-red-600' : 
                          categoryComparison.change < 0 ? 'text-green-600' : 'text-gray-600'
                        }`}>
                          {categoryComparison.change > 0 ? '+' : ''}
                          {formatCurrency(categoryComparison.change)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">Performance</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">Share of Total</p>
                      <p className="text-lg font-semibold text-gray-900">
                        {categoryData.percentage.toFixed(1)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Monthly Trend</p>
                      <div className="flex items-center">
                        {getTrendIcon(categoryData.monthlyTrend)}
                        <span className={`ml-2 text-lg font-semibold ${
                          categoryData.monthlyTrend > 0 ? 'text-red-600' : 
                          categoryData.monthlyTrend < 0 ? 'text-green-600' : 'text-gray-600'
                        }`}>
                          {Math.abs(categoryData.monthlyTrend).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}