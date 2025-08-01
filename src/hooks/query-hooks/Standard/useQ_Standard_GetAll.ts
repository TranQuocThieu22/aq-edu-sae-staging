import baseAxios from "@/api/config/baseAxios"
import { IStandard } from "@/interfaces/standard"
import { useQuery, UseQueryOptions } from "@tanstack/react-query"

export default function useQ_Standard_GetAll({ options }: { options?: Partial<UseQueryOptions<IStandard[], Error>> } = {}) {
    const query = useQuery<IStandard[]>({
        queryKey: ["useQ_Standard_GetAll"],
        queryFn: async () => {
            const res = await baseAxios.get("/Standard/GetAll")
            return res.data.data
        },
        ...options
    })
    return query
}