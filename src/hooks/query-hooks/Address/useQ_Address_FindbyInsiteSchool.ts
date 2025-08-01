import baseAxios from '@/api/config/baseAxios'
import { IAddress } from '@/interfaces/address'
import { useQuery } from '@tanstack/react-query'

interface IParams {
  name?: string
  isInsiteSchool?: boolean
}

export default function useQ_Address_FindbyInsiteSchool({ params }: { params: IParams }) {
  const query = useQuery<IAddress[]>({
    queryKey: ["useQ_Address_FindbyInsiteSchool"],
    queryFn: async () => {
      const res = await baseAxios.get("/Address/FindbyInsiteSchool", {
        params
      })
      return res.data.data
    }
  })
  return query
}