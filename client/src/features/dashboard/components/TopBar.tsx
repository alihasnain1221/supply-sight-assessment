import React from 'react'
import { DateRange } from '../types'

interface TopBarProps {
  dateRange: DateRange
  onDateRangeChange: (range: DateRange) => void
}

export const TopBar: React.FC<TopBarProps> = ({ dateRange, onDateRangeChange }) => {
  const dateRangeOptions = [
    { days: 7, label: '7D' },
    { days: 14, label: '14D' },
    { days: 30, label: '30D' }
  ]

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 py-4 md:px-6 md:py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          {/* Logo and Title */}
          <div className="flex items-center mb-4 sm:mb-0">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <h1 className="text-xl font-semibold text-gray-900">SupplySight Dashboard</h1>
          </div>

          {/* Date Range Selector */}
          <div className="flex space-x-2">
            {dateRangeOptions.map((option) => (
              <button
                key={option.days}
                onClick={() => onDateRangeChange({ days: option.days })}
                className={`
                  px-3 py-2 text-sm font-medium rounded-md transition-colors
                  ${dateRange.days === option.days
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }
                `}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
