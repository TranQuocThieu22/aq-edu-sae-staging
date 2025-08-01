import baseAxios from '@/api/config/baseAxios'
import { useQuery } from '@tanstack/react-query'

interface IParams {
  pageSize?: number
  pageNumber?: number
}

export default function useQ_AQ_AQSyncDataHistory({ params }: { params: IParams }) {
  const query = useQuery<IAQSyncDataHistory[]>({
    queryKey: ["useQ_AQ_AQSyncDataHistory"],
    queryFn: async () => {
      const res = await baseAxios.get("/AQ/AQSyncDataHistory", {
        params
      })
      return res.data.data
    }
  })
  return query
}