'use client';

import { useMemo } from 'react';
import { CategoryInsights } from '@/types/expense';
import { formatCurrency } from '@/lib/utils';
import { CATEGORY_COLORS } from '@/lib/constants';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Line,
  Area,
  AreaChart,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ComposedChart,
} from 'recharts';
import { TrendingUp, TrendingDown, Activity, BarChart3 } from 'lucide-react';

interface CategoryChartsProps {
  insights: CategoryInsights;
  isLoading?: boolean;
}

export default function CategoryCharts({ insights, isLoading }: CategoryChartsProps) {
  const { topCategories, categoryComparisons, timeSeriesData } = insights;

  const chartData = useMemo(() => {
    return topCategories
      .filter(cat => cat.totalAmount > 0)
      .map(cat => ({
        name: cat.category,
        value: cat.totalAmount,
        percentage: cat.percentage,
        count: cat.transactionCount,
        average: cat.averageAmount,
        color: cat.color,
        trend: cat.monthlyTrend
      }));
  }, [topCategories]);

  const comparisonData = useMemo(() => {
    return categoryComparisons
      .filter(comp => comp.currentPeriod > 0 || comp.previousPeriod > 0)
      .map(comp => ({
        category: comp.category,
        current: comp.currentPeriod,
        previous: comp.previousPeriod,
        change: comp.changePercentage
      }));
  }, [categoryComparisons]);

  const radarData = useMemo(() => {
    const maxAmount = Math.max(...topCategories.map(cat => cat.totalAmount));
    const maxCount = Math.max(...topCategories.map(cat => cat.transactionCount));
    const maxAverage = Math.max(...topCategories.map(cat => cat.averageAmount));

    return topCategories
      .filter(cat => cat.totalAmount > 0)
      .map(cat => ({
        category: cat.category,
        amount: maxAmount > 0 ? (cat.totalAmount / maxAmount) * 100 : 0,
        frequency: maxCount > 0 ? (cat.transactionCount / maxCount) * 100 : 0,
        average: maxAverage > 0 ? (cat.averageAmount / maxAverage) * 100 : 0,
      }))
      .slice(0, 6); // Limit to top 6 for readability
  }, [topCategories]);

  const renderTooltip = (value: number, name: string, unit: string = '$') => {
    if (name === 'percentage') {
      return [`${value.toFixed(1)}%`, 'Percentage'];
    }
    if (name === 'count' || name === 'frequency') {
      return [value.toString(), name === 'count' ? 'Transactions' : 'Frequency Score'];
    }
    if (name === 'change') {
      return [`${value > 0 ? '+' : ''}${value.toFixed(1)}%`, 'Change'];
    }
    if (name === 'trend') {
      return [`${value > 0 ? '+' : ''}${value.toFixed(1)}%`, 'Monthly Trend'];
    }
    return [`${unit}${typeof value === 'number' ? value.toLocaleString() : value}`, name];
  };

  const renderPieTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; payload: { percentage: number; count: number } }> }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-900">{data.name}</p>
          <p className="text-blue-600">{formatCurrency(data.value)}</p>
          <p className="text-sm text-gray-500">{data.payload.percentage.toFixed(1)}% of total</p>
          <p className="text-sm text-gray-500">{data.payload.count} transactions</p>
        </div>
      );
    }
    return null;
  };

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string | number }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-900">{label}</p>
          {payload.map((entry: { name: string; value: number; color: string }, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (isLoading) {
    return (
      <div className="space-y-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
              <div className="h-80 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (chartData.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <div className="text-gray-300 mb-4">
            <BarChart3 className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Data to Display</h3>
          <p className="text-gray-500">Adjust your filters to see category analytics and charts.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Main Category Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Category Distribution</h3>
            <div className="text-sm text-gray-500">
              Total: {formatCurrency(insights.totalAnalyzed)}
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  labelLine={false}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={renderPieTooltip} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart - Amount vs Count */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Amount vs Transaction Count</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={60} />
                <YAxis yAxisId="left" tickFormatter={(value) => `$${value}`} />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip 
                  formatter={(value, name) => renderTooltip(value as number, name as string)}
                  labelStyle={{ color: '#374151' }}
                />
                <Legend />
                <Bar
                  yAxisId="left"
                  dataKey="value"
                  fill="#3b82f6"
                  name="Total Amount"
                  radius={[2, 2, 0, 0]}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="count"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  name="Transaction Count"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Period Comparison */}
      {comparisonData.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Period Comparison</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" angle={-45} textAnchor="end" height={60} />
                <YAxis tickFormatter={(value) => `$${value}`} />
                <Tooltip formatter={(value, name) => renderTooltip(value as number, name as string)} />
                <Legend />
                <Bar dataKey="previous" fill="#6b7280" name="Previous Period" />
                <Bar dataKey="current" fill="#3b82f6" name="Current Period" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          {/* Trend Indicators */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {comparisonData.map((comp) => (
              <div key={comp.category} className="flex items-center justify-center p-3 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="text-xs font-medium text-gray-600 mb-1">{comp.category}</div>
                  <div className={`flex items-center justify-center text-sm font-semibold ${
                    comp.change > 0 ? 'text-red-600' : comp.change < 0 ? 'text-green-600' : 'text-gray-600'
                  }`}>
                    {comp.change > 0 ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : comp.change < 0 ? (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    ) : (
                      <Activity className="h-3 w-3 mr-1" />
                    )}
                    {Math.abs(comp.change).toFixed(0)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Time Series Chart */}
      {timeSeriesData.length > 1 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending Trends Over Time</h3>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis tickFormatter={(value) => `$${value}`} />
                <Tooltip content={CustomTooltip} />
                <Legend />
                {Object.entries(CATEGORY_COLORS).map(([category, color]) => (
                  <Area
                    key={category}
                    type="monotone"
                    dataKey={category}
                    stackId="1"
                    stroke={color}
                    fill={color}
                    fillOpacity={0.6}
                    name={category}
                  />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Radar Chart - Multi-dimensional Analysis */}
      {radarData.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Multi-dimensional Analysis</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="category" />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 100]} 
                  tickFormatter={(value) => `${value}%`}
                />
                <Radar
                  name="Total Amount"
                  dataKey="amount"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Radar
                  name="Frequency"
                  dataKey="frequency"
                  stroke="#f59e0b"
                  fill="#f59e0b"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Radar
                  name="Average Amount"
                  dataKey="average"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Legend />
                <Tooltip 
                  formatter={(value: number, name: string) => [
                    `${value.toFixed(1)}%`,
                    name
                  ]}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            <p>This radar chart shows relative performance across three dimensions: spending amount, transaction frequency, and average transaction size.</p>
          </div>
        </div>
      )}
    </div>
  );
}