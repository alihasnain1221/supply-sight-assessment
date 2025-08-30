import { useQuery } from '@apollo/client'
import { GET_WAREHOUSES } from '../graphql/queries'

interface WarehousesResponse {
  warehouses: string[]
}

export const useWarehouses = () => {
  const { data, loading, error, refetch } = useQuery<WarehousesResponse>(
    GET_WAREHOUSES,
    {
      fetchPolicy: 'cache-first',
    }
  )



  return {
    warehouses: data?.warehouses || [],
    loading,
    error,
    refetch,
  }
}
