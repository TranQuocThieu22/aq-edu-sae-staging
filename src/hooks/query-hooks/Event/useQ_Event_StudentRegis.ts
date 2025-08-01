import baseAxios from "@/api/config/baseAxios"
import { IStandard } from "@/interfaces/standard"
import { useQuery, UseQueryOptions } from "@tanstack/react-query"

export default function useQ_Event_StudentRegis({ options }: { options?: Partial<UseQueryOptions<IStandard[], Error>> } = {}) {
  const query = useQuery<IStandard[]>({
    queryKey: ["useQ_Event_StudentRegis"],
    queryFn: async () => {
      const res = await baseAxios.get("/Event/StudentRegis")
      return res.data.data
    },
    ...options
  })
  return query
}