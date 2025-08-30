import { gql } from '@apollo/client'

export const GET_DASHBOARD_DATA = gql`
  query GetDashboardData($range: DateRange!) {
    dashboard(range: $range) {
      kpis {
        totalStock
        totalDemand
        fillRate
        productCount
      }
      products {
        id
        name
        sku
        warehouse
        stock
        demand
        status
        createdAt
        updatedAt
      }
      trends {
        date
        stock
        demand
      }
      warehouses
    }
  }
`

export const GET_PRODUCTS = gql`
  query GetProducts($filter: ProductFilter, $pagination: PaginationInput) {
    products(filter: $filter, pagination: $pagination) {
      products {
        id
        name
        sku
        warehouse
        stock
        demand
        status
        createdAt
        updatedAt
      }
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
`

export const GET_WAREHOUSES = gql`
  query GetWarehouses {
    warehouses
  }
`
