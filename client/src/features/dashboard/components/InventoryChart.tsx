import React, { useMemo } from 'react'
import { LineChart, LineChartSeries } from '../../shared/components/charts'
import { TrendPoint } from '../types'

interface InventoryChartProps {
  trends: TrendPoint[]
}

export const InventoryChart: React.FC<InventoryChartProps> = ({ trends }) => {
  // Transform data for better chart display
  const chartData = useMemo(() => {
    return trends.map(trend => ({
      ...trend,
      // Format date for better display
      formattedDate: new Date(trend.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      })
    }))
  }, [trends])

  // Define chart series with proper typing
  const series: LineChartSeries<typeof chartData[0]>[] = [
    {
      key: 'stock',
      color: '#3B82F6', // Blue
      name: 'Stock Level',
      strokeWidth: 3
    },
    {
      key: 'demand',
      color: '#EF4444', // Red
      name: 'Demand Level',
      strokeWidth: 3
    }
  ]

  // Custom tooltip formatter for better UX
  const tooltipFormatter = (value: any, name: string): [string, string] => {
    const formattedValue = typeof value === 'number' ? value.toLocaleString() : String(value)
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
        <h3 className="text-lg font-semibold text-gray-900">Inventory Trends</h3>
        <div className="flex items-center space-x-4 text-sm text-gray-600">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span>Stock</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <span>Demand</span>
          </div>
        </div>
      </div>

      <LineChart
        data={chartData}
        series={series}
        xAxisKey="formattedDate"
        height={300}
        tooltipFormatter={tooltipFormatter}
        xAxisFormatter={xAxisFormatter}
        showGrid={true}
        showLegend={false}
      />

      <div className="mt-4 text-center text-sm text-gray-500">
        <p>Data points: {trends.length} • Last updated: {new Date().toLocaleTimeString()}</p>
      </div>
    </div>
  )
}
