import React from 'react'
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { BaseChart } from './BaseChart'

export interface LineChartDataPoint {
  [key: string]: string | number
}

export interface LineChartSeries<T extends LineChartDataPoint> {
  key: keyof T
  color: string
  name: string
  strokeWidth?: number
}

export interface LineChartProps<T extends LineChartDataPoint> {
  data: T[]
  series: LineChartSeries<T>[]
  xAxisKey: keyof T
  height?: number
  className?: string
  showGrid?: boolean
  showLegend?: boolean
  tooltipFormatter?: (value: any, name: string) => [string, string]
  xAxisFormatter?: (value: any) => string
  yAxisFormatter?: (value: any) => string
}

export const LineChart = <T extends LineChartDataPoint>({
  data,
  series,
  xAxisKey,
  height = 400,
  className = '',
  showGrid = true,
  showLegend = true,
  tooltipFormatter,
  xAxisFormatter,
  yAxisFormatter
}: LineChartProps<T>) => {
  const defaultTooltipFormatter = (value: any, name: string) => [
    typeof value === 'number' ? value.toLocaleString() : value,
    name
  ]

  const defaultXAxisFormatter = (value: any) => {
    if (typeof value === 'string' && value.length > 10) {
      return value.substring(0, 10) + '...'
    }
    return value
  }

  const defaultYAxisFormatter = (value: any) => {
    if (typeof value === 'number') {
      return value.toLocaleString()
    }
    return value
  }

  return (
    <BaseChart<T> data={data} height={height} className={className}>
      <RechartsLineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />}
        
        <XAxis
          dataKey={xAxisKey as string}
          tickFormatter={xAxisFormatter || defaultXAxisFormatter}
          stroke="#6b7280"
          fontSize={12}
        />
        
        <YAxis
          tickFormatter={yAxisFormatter || defaultYAxisFormatter}
          stroke="#6b7280"
          fontSize={12}
        />
        
        <Tooltip
          formatter={tooltipFormatter || defaultTooltipFormatter}
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        />
        
        {showLegend && (
          <Legend
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="line"
            iconSize={12}
          />
        )}
        
        {series.map((seriesItem, index) => (
          <Line
            key={index}
            type="monotone"
            dataKey={seriesItem.key as string}
            stroke={seriesItem.color}
            strokeWidth={seriesItem.strokeWidth || 2}
            dot={{ fill: seriesItem.color, strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: seriesItem.color, strokeWidth: 2 }}
            name={seriesItem.name}
          />
        ))}
      </RechartsLineChart>
    </BaseChart>
  )
}
