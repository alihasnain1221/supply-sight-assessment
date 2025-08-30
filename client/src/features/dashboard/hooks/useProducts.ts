import { useQuery } from '@apollo/client'
import { GET_PRODUCTS } from '../graphql/queries'
import { DashboardFilters, Product } from '../types'

interface ProductsResponse {
  products: {
    products: Product[]
    totalCount: number
    hasNextPage: boolean
    hasPreviousPage: boolean
  }
}

interface ProductsVariables {
  filter?: {
    search?: string
    warehouse?: string
    status?: string
  }
  pagination?: {
    page: number
    limit: number
  }
}

export const useProducts = (filters: DashboardFilters) => {
  // Transform filters to GraphQL variables
  const variables: ProductsVariables = {
    filter: {
      search: filters.search || undefined,
      warehouse: filters.warehouse || undefined,
      status: filters.status === 'ALL' ? undefined : filters.status,
    },
    pagination: {
      page: 1,
      limit: 10,
    },
  }

  

  const { data, loading, error, refetch } = useQuery<ProductsResponse>(
    GET_PRODUCTS,
    {
      variables,
      fetchPolicy: 'cache-and-network',
      notifyOnNetworkStatusChange: true,
    }
  )



  return {
    products: data?.products.products || [],
    totalCount: data?.products.totalCount || 0,
    hasNextPage: data?.products.hasNextPage || false,
    hasPreviousPage: data?.products.hasPreviousPage || false,
    loading,
    error,
    refetch,
  }
}
