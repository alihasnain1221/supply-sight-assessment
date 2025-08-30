import { useQuery } from '@apollo/client'
import { GET_DASHBOARD_DATA } from '../graphql/queries'
import { DashboardData, DateRange } from '../types'

export const useDashboardData = (dateRange: DateRange) => {

  
  const { data, loading, error, refetch } = useQuery<{ dashboard: DashboardData }>(
    GET_DASHBOARD_DATA,
    {
      variables: { range: dateRange },
      fetchPolicy: 'cache-and-network',
    }
  )



  return {
    dashboardData: data?.dashboard,
    loading,
    error,
    refetch,
  }
}
