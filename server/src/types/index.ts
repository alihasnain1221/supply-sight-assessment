export interface Product {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  demand: number;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export type ProductStatus = 'HEALTHY' | 'LOW' | 'CRITICAL';

export interface KPIData {
  totalStock: number;
  totalDemand: number;
  fillRate: number;
  productCount: number;
}

export interface TrendPoint {
  date: string;
  stock: number;
  demand: number;
}

export interface DashboardData {
  kpis: KPIData;
  products: Product[];
  trends: TrendPoint[];
  warehouses: string[];
}

export interface ProductConnection {
  products: Product[];
  totalCount: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface DateRange {
  days: number;
}

export interface ProductFilter {
  search?: string;
  warehouse?: string;
  status?: ProductStatus;
}

export interface PaginationInput {
  page: number;
  limit: number;
}

export interface UpdateProductDemandInput {
  productId: string;
  newDemand: number;
}

export interface TransferStockInput {
  productId: string;
  fromWarehouse: string;
  toWarehouse: string;
  quantity: number;
}
