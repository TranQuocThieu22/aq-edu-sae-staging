import baseAxios from '@/api/config/baseAxios'
import { useQuery, UseQueryOptions } from '@tanstack/react-query'

interface IParams {
  params: {
    documentType?: number
  }
  options?: Partial<UseQueryOptions<IDocument[], Error>>
}

export default function useQ_Document_GetByType({ params, options }: IParams) {
  const query = useQuery<IDocument[]>({
    queryKey: ["useQ_Document_GetByType", params],
    queryFn: async () => {
      const res = await baseAxios.get(`/Document/GetByType`, {
        params
      })
      return res.data.data
    },
    ...options
  })
  return query
}