import React from 'react'
import { ResponsiveContainer } from 'recharts'

interface BaseChartProps<T> {
  data: T[]
  children: React.ReactElement
  height?: number
  className?: string
}

export const BaseChart = <T extends Record<string, any>>({
  data,
  children,
  height = 400,
  className = ''
}: BaseChartProps<T>) => {
  if (!data || data.length === 0) {
    return (
      <div className={`flex items-center justify-center bg-gray-50 rounded-lg ${className}`} style={{ height }}>
        <div className="text-center text-gray-500">
          <p className="text-sm">No data available</p>
        </div>
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={height} className={className}>
      {children}
    </ResponsiveContainer>
  )
}
