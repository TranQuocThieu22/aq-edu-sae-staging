import baseAxios from '@/api/config/baseAxios'
import { IDepartment } from '@/interfaces/department'
import { useQuery, UseQueryOptions } from '@tanstack/react-query'

export default function useQ_Department_GetWorkingUnit({ options }: { options?: Partial<UseQueryOptions<IDepartment[], Error>> } = {}) {
    const query = useQuery<IDepartment[]>({
        queryKey: ["useQ_Department_GetWorkingUnit"],
        queryFn: async () => {
            const res = await baseAxios.get("/Department/GetWorkingUnit")
            return res.data.data
        },
        ...options,
    })
    return query
}