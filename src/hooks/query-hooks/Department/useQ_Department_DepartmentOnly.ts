import baseAxios from '@/api/config/baseAxios'
import { IDepartment } from '@/interfaces/department'
import { useQuery, UseQueryOptions } from '@tanstack/react-query'

export default function useQ_Department_DepartmentOnly({ options }: { options?: Partial<UseQueryOptions<IDepartment[], Error>> } = {}) {
    const query = useQuery<IDepartment[]>({
        queryKey: ["useQ_Department_DepartmentOnly"],
        queryFn: async () => {
            const res = await baseAxios.get("/Department/DepartmentOnly")
            return res.data.data
        },
        ...options,
    })
    return query
}