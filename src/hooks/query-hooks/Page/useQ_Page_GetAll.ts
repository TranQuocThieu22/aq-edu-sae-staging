import baseAxios from "@/api/config/baseAxios"
import { IPage } from "@/interfaces/page"
import { useQuery } from "@tanstack/react-query"

export default function useQ_Page_GetAll() {
  const query = useQuery<IPage[]>({
    queryKey: ["useQ_Page_GetAll"],
    queryFn: async () => {
      const res = await baseAxios.get("/Page/GetAll")
      return res.data.data
    }
  })
  return query
}