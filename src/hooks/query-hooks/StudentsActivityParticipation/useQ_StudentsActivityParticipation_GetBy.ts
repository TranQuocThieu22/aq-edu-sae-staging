import baseAxios from "@/api/config/baseAxios"
import { IStudentEvent } from "@/interfaces/StudentEvent"
import { useQuery, UseQueryOptions } from "@tanstack/react-query"

export default function useQ_StudentsActivityParticipation_GetBy({
  params,
  options,
}: {
  params?: string,
  options?: Partial<UseQueryOptions<IStudentEvent[], Error>>,
} = {},) {
  const query = useQuery<IStudentEvent[]>({
    queryKey: [`useQ_StudentsActivityParticipation_GetBy`, params],
    queryFn: async () => {
      const res = await baseAxios.get(`/StudentsActivityParticipation/Getby${params}`)
      return res.data.data
    },
    ...options
  })
  return query
}