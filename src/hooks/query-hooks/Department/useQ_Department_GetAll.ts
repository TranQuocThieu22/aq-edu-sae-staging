import baseAxios from "@/api/config/baseAxios"
import { useQuery, UseQueryOptions } from "@tanstack/react-query"

interface I {
    id?: number,
    code?: string,
    name?: string,
    concurrencyStamp?: string
    note?: string
}

export default function useQ_Department_GetAll({ options }: { options?: Partial<UseQueryOptions<I[], Error>> } = {}) {
    const query = useQuery<I[]>({
        queryKey: ["useQ_Department_GetAll"],
        queryFn: async () => {
            const res = await baseAxios.get("/Department/GetAll")
            return res.data.data
        },
        ...options
    })
    return query
}