import { gql } from 'apollo-server-express';

export const typeDefs = gql`
  # Core Types
  type Product {
    id: ID!
    name: String!
    sku: String!
    warehouse: String!
    stock: Int!
    demand: Int!
    status: ProductStatus!
    createdAt: String!
    updatedAt: String!
  }

  enum ProductStatus {
    HEALTHY
    LOW
    CRITICAL
  }

  # Dashboard Data
  type DashboardData {
    kpis: KPIData!
    products: [Product!]!
    trends: [TrendPoint!]!
    warehouses: [String!]!
  }

  type KPIData {
    totalStock: Int!
    totalDemand: Int!
    fillRate: Float!
    productCount: Int!
  }

  type TrendPoint {
    date: String!
    stock: Int!
    demand: Int!
  }

  # Queries
  type Query {
    dashboard(range: DateRange!): DashboardData!
    products(
      filter: ProductFilter
      pagination: PaginationInput
    ): ProductConnection!
    warehouses: [String!]!
  }

  # Mutations
  type Mutation {
    updateProductDemand(input: UpdateProductDemandInput!): Product!
    transferStock(input: TransferStockInput!): Product!
  }

  # Input Types
  input DateRange {
    days: Int! # 7, 14, or 30
  }

  input ProductFilter {
    search: String
    warehouse: String
    status: ProductStatus
  }

  input PaginationInput {
    page: Int!
    limit: Int!
  }

  input UpdateProductDemandInput {
    productId: ID!
    newDemand: Int!
  }

  input TransferStockInput {
    productId: ID!
    fromWarehouse: String!
    toWarehouse: String!
    quantity: Int!
  }

  type ProductConnection {
    products: [Product!]!
    totalCount: Int!
    hasNextPage: Boolean!
    hasPreviousPage: Boolean!
  }


`;
