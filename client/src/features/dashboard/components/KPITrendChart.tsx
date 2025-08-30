import React, { useMemo } from 'react'
import { BarChart, BarChartSeries } from '../../shared/components/charts'
import { TrendPoint } from '../types'

interface KPITrendChartProps {
  trends: TrendPoint[]
}

export const KPITrendChart: React.FC<KPITrendChartProps> = ({ trends }) => {
  // Transform data for better chart display
  const chartData = useMemo(() => {
    return trends.map(trend => ({
      ...trend,
      // Format date for better display
      formattedDate: new Date(trend.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      }),
      // Calculate fill rate for each point - more realistic calculation
      fillRate: Math.round((trend.stock / trend.demand) * 100)
    }))
  }, [trends])

  // Define chart series with proper typing
  const series: BarChartSeries<typeof chartData[0]>[] = [
    {
      key: 'fillRate',
      color: '#10B981', // Green
      name: 'Fill Rate %',
      fillOpacity: 0.8
    }
  ]

  // Custom tooltip formatter for better UX
  const tooltipFormatter = (value: any, name: string): [string, string] => {
    const formattedValue = typeof value === 'number' ? `${value}%` : String(value)
    return [formattedValue, name]
  }

  // Custom date formatter for X-axis
  const xAxisFormatter = (value: string) => {
    if (value.length > 8) {
      return value.substring(0, 8)
    }
    return value
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Fill Rate Trends</h3>
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span>Fill Rate %</span>
          </div>
        </div>
      </div>

      <BarChart
        data={chartData}
        series={series}
        xAxisKey="formattedDate"
        height={300}
        tooltipFormatter={tooltipFormatter}
        xAxisFormatter={xAxisFormatter}
        showGrid={true}
        showLegend={false}
        barSize={15}
      />

      <div className="mt-4 text-center text-sm text-gray-500">
        <p>Fill rate shows the percentage of demand that can be met with current stock</p>
      </div>
    </div>
  )
}
