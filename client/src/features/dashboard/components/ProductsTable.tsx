import React from 'react'
import { Product, DashboardFilters } from '../types'
import { useDrawer } from '../context/DrawerContext'
import { DebouncedSearch } from '../../shared/components/DebouncedSearch'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ProductsTableProps {
  products: Product[]
  filters: DashboardFilters
  onFiltersChange: (filters: Partial<DashboardFilters>) => void
  warehouses: string[]
  loading: boolean
}

export const ProductsTable: React.FC<ProductsTableProps> = ({ 
  products, 
  filters, 
  onFiltersChange, 
  warehouses, 
  loading 
}) => {
  const { openDrawer } = useDrawer()
  
  // Local search state to prevent parent re-renders
  const [localSearch, setLocalSearch] = React.useState(filters.search || '')
  
  // Pagination state
  const [currentPage, setCurrentPage] = React.useState(1)
  const itemsPerPage = 10
  
  // Client-side filtering to avoid re-rendering the entire dashboard
  const filteredProducts = React.useMemo(() => {
    return products.filter(product => {
      // Search filter (by name, SKU, or ID) - use local search
      if (localSearch) {
        const searchLower = localSearch.toLowerCase()
        const matchesSearch = 
          product.name.toLowerCase().includes(searchLower) ||
          product.sku.toLowerCase().includes(searchLower) ||
          product.id.toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }
      
      // Warehouse filter
      if (filters.warehouse && product.warehouse !== filters.warehouse) {
        return false
      }
      
      // Status filter
      if (filters.status && filters.status !== 'ALL' && product.status !== filters.status) {
        return false
      }
      
      return true
    })
  }, [products, localSearch, filters.warehouse, filters.status])
  
  // Paginated products
  const paginatedProducts = React.useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    return filteredProducts.slice(startIndex, endIndex)
  }, [filteredProducts, currentPage])
  
  // Calculate pagination info
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const startItem = (currentPage - 1) * itemsPerPage + 1
  const endItem = Math.min(currentPage * itemsPerPage, filteredProducts.length)

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1)
  }, [localSearch, filters.warehouse, filters.status])
  
  // Sync local search with external filters when they change
  React.useEffect(() => {
    setLocalSearch(filters.search || '')
  }, [filters.search])
  
  // Pagination handlers
  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)))
  }
  
  const goToNextPage = () => goToPage(currentPage + 1)
  const goToPreviousPage = () => goToPage(currentPage - 1)
  
  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      {/* Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 flex gap-2">
            <DebouncedSearch
              value={localSearch}
              onChange={setLocalSearch}
              placeholder="Search products by name or SKU"
              debounceMs={300}
              className="flex-1"
            />
            {localSearch && (
              <button
                onClick={() => setLocalSearch('')}
                className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                title="Clear search"
              >
                Clear
              </button>
            )}
          </div>

          {/* Warehouse Filter */}
          <div className="w-full sm:w-48">
            <select
              value={filters.warehouse}
              onChange={(e) => onFiltersChange({ warehouse: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">All Warehouses</option>
              {warehouses.map((warehouse) => (
                <option key={warehouse} value={warehouse}>
                  {warehouse}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="w-full sm:w-48">
            <select
              value={filters.status}
              onChange={(e) => onFiltersChange({ status: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="HEALTHY">Healthy</option>
              <option value="LOW">Low</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Counter */}
      <div className="mb-4 text-sm text-gray-600">
        Showing {startItem}-{endItem} of {filteredProducts.length} products
        {localSearch && (
          <span className="ml-2 text-blue-600">
            • Search: "{localSearch}"
          </span>
        )}
      </div>
      
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                SKU
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Warehouse
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Demand
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedProducts.map((product) => (
              <tr 
                key={product.id} 
                className="hover:bg-gray-50 cursor-pointer transition-colors duration-150"
                onClick={() => openDrawer(product)}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{product.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {product.sku}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {product.warehouse}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {product.stock.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {product.demand.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`
                    inline-flex px-2 py-1 text-xs font-semibold rounded-full
                    ${product.status === 'HEALTHY' ? 'bg-green-100 text-green-800' : ''}
                    ${product.status === 'LOW' ? 'bg-yellow-100 text-yellow-800' : ''}
                    ${product.status === 'CRITICAL' ? 'bg-red-100 text-red-800' : ''}
                  `}>
                    {product.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Page {currentPage} of {totalPages}
          </div>
          
          <div className="flex items-center space-x-2">
            {/* Previous Page Button */}
            <button
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            
            {/* Page Numbers */}
            <div className="flex items-center space-x-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                // Show first page, last page, current page, and pages around current
                const shouldShow = 
                  page === 1 || 
                  page === totalPages || 
                  Math.abs(page - currentPage) <= 1
                
                if (shouldShow) {
                  return (
                    <button
                      key={page}
                      onClick={() => goToPage(page)}
                      className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                        page === currentPage
                          ? 'bg-primary-600 text-white'
                          : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50 hover:text-gray-700'
                      }`}
                    >
                      {page}
                    </button>
                  )
                } else if (page === currentPage - 2 || page === currentPage + 2) {
                  return <span key={page} className="px-2 text-gray-400">...</span>
                }
                return null
              })}
            </div>
            
            {/* Next Page Button */}
            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {filteredProducts.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          {products.length === 0 ? 'No products available.' : 'No products found matching the current filters.'}
        </div>
      )}
    </div>
  )
}
