import React, { useState, useMemo } from 'react'
import { DashboardLayout } from './DashboardLayout'
import { TopBar } from './TopBar'
import { KPICards } from '../components/KPICards'
import { InventoryChart } from '../components/InventoryChart'
import { KPITrendChart } from '../components/KPITrendChart'
import { ProductsTable } from '../components/ProductsTable'
import { ProductDetailDrawer } from '../components/ProductDetailDrawer'
import { DateRange, DashboardFilters, Product } from '../types'
import { useDashboardData } from '../hooks/useDashboardData'
import { useWarehouses } from '../hooks/useWarehouses'
import { DrawerProvider } from '../context/DrawerContext'

const DEFAULT_DATE_RANGE: DateRange = { days: 7 }

export const Dashboard: React.FC = () => {
  const [dateRange, setDateRange] = useState<DateRange>(DEFAULT_DATE_RANGE)
  const [filters, setFilters] = useState<DashboardFilters>({
    search: '',
    warehouse: '',
    status: 'ALL'
  })

  // Fetch dashboard data
  const { 
    dashboardData, 
    loading: dashboardLoading, 
    error: dashboardError 
  } = useDashboardData(dateRange)

  // Fetch warehouses
  const { 
    warehouses, 
    loading: warehousesLoading 
  } = useWarehouses()

  // Combined loading state
  const isLoading = dashboardLoading || warehousesLoading
  const hasError = dashboardError

  // Use products from dashboard data for client-side filtering and pagination
  const displayProducts = useMemo(() => {
    if (!dashboardData?.products) return []
    return dashboardData.products
  }, [dashboardData?.products])

  const handleDateRangeChange = (newRange: DateRange) => {
    setDateRange(newRange)
  }

  const handleFiltersChange = (newFilters: Partial<DashboardFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }

  if (hasError) {
    const errorMessage = dashboardError?.message || 'An unknown error occurred'
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-red-600 mb-2">
            Failed to load dashboard
          </h2>
          <p className="text-gray-600 mb-4">
            {errorMessage}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="btn btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <DrawerProvider>
      <DashboardLayout>
        <TopBar 
          dateRange={dateRange}
          onDateRangeChange={handleDateRangeChange}
        />
        
        <main className="
          container mx-auto px-4 py-6
          md:px-6 md:py-8
          lg:px-8 lg:py-10
        ">
          {/* KPI Cards */}
          {!isLoading && dashboardData && (
            <div className="
              grid grid-cols-1 gap-4 mb-8
              md:grid-cols-3 md:gap-6
            ">
              <KPICards kpis={dashboardData.kpis} />
            </div>
          )}

          {/* Chart Section */}
          {!isLoading && dashboardData && (
            <div className="
              mb-8
              lg:grid lg:grid-cols-2 lg:gap-8
            ">
              <InventoryChart trends={dashboardData.trends} />
              <KPITrendChart trends={dashboardData.trends} />
            </div>
          )}

          {/* Table Section */}
          <div className="
            bg-white rounded-lg shadow
            overflow-hidden
          ">
            <ProductsTable 
              products={displayProducts}
              filters={filters}
              onFiltersChange={handleFiltersChange}
              warehouses={warehouses || []}
              loading={isLoading}
            />
          </div>
        </main>

        {/* Product Detail Drawer */}
        <ProductDetailDrawer />
      </DashboardLayout>
    </DrawerProvider>
  )
}
