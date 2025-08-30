import React, { useState, useEffect, useCallback } from 'react'
import { Search, X } from 'lucide-react'
import { clsx } from 'clsx'

interface DebouncedSearchProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  debounceMs?: number
  disabled?: boolean
  clearable?: boolean
}

export const DebouncedSearch: React.FC<DebouncedSearchProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
  debounceMs = 300,
  disabled = false,
  clearable = true
}) => {
  const [inputValue, setInputValue] = useState(value)
  const [isSearching, setIsSearching] = useState(false)

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputValue !== value) {
        setIsSearching(true)
        onChange(inputValue)
        // Reset searching state after a brief delay to show the search was performed
        setTimeout(() => setIsSearching(false), 200)
      }
    }, debounceMs)

    return () => clearTimeout(timer)
  }, [inputValue, value, onChange, debounceMs])

  // Sync input value when external value changes
  useEffect(() => {
    setInputValue(value)
  }, [value])

  const handleClear = useCallback(() => {
    setInputValue('')
    onChange('')
  }, [onChange])

  return (
    <div className={clsx('relative', className)}>
      {/* Search Icon */}
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search 
          className={clsx(
            'h-4 w-4',
            isSearching ? 'text-blue-500 animate-pulse' : 'text-gray-400'
          )} 
        />
      </div>

      {/* Input Field */}
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={clsx(
          'block w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg',
          'text-sm placeholder-gray-500',
          'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500',
          'disabled:bg-gray-50 disabled:cursor-not-allowed',
          'transition-colors duration-200'
        )}
      />

      {/* Clear Button */}
      {clearable && inputValue && (
        <button
          type="button"
          onClick={handleClear}
          disabled={disabled}
          className={clsx(
            'absolute inset-y-0 right-0 pr-3 flex items-center',
            'text-gray-400 hover:text-gray-600 transition-colors duration-200',
            'disabled:cursor-not-allowed disabled:opacity-50'
          )}
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {/* Search Indicator */}
      {isSearching && (
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
          <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-500 border-t-transparent"></div>
        </div>
      )}
    </div>
  )
}
