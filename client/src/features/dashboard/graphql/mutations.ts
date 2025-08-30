import { gql } from '@apollo/client'

// Update Product Demand Mutation
export const UPDATE_PRODUCT_DEMAND = gql`
  mutation UpdateProductDemand($input: UpdateProductDemandInput!) {
    updateProductDemand(input: $input) {
      id
      name
      sku
      warehouse
      stock
      demand
      status
    }
  }
`

// Transfer Stock Mutation
export const TRANSFER_STOCK = gql`
  mutation TransferStock($input: TransferStockInput!) {
    transferStock(input: $input) {
      id
      name
      sku
      warehouse
      stock
      demand
      status
    }
  }
`

// Input types for TypeScript
export interface UpdateProductDemandInput {
  productId: string
  newDemand: number
}

export interface TransferStockInput {
  productId: string
  fromWarehouse: string
  toWarehouse: string
  quantity: number
}

// Response types
export interface UpdateProductDemandResponse {
  updateProductDemand: {
    id: string
    name: string
    sku: string
    warehouse: string
    stock: number
    demand: number
    status: string
  }
}

export interface TransferStockResponse {
  transferStock: {
    id: string
    name: string
    sku: string
    warehouse: string
    stock: number
    demand: number
    status: string
  }
}
