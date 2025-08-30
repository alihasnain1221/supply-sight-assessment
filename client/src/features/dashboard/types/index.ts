export interface DashboardData {
  kpis: KPIData
  products: Product[]
  trends: TrendPoint[]
  warehouses: string[]
}

export interface KPIData {
  totalStock: number
  totalDemand: number
  fillRate: number
  productCount: number
}

export interface Product {
  id: string
  name: string
  sku: string
  warehouse: string
  stock: number
  demand: number
  status: ProductStatus
  createdAt: string
  updatedAt: string
}

export type ProductStatus = 'HEALTHY' | 'LOW' | 'CRITICAL'

export interface TrendPoint {
  date: string
  stock: number
  demand: number
}

export interface DateRange {
  days: number
}

export interface DashboardFilters {
  search: string
  warehouse: string
  status: ProductStatus | 'ALL'
}
