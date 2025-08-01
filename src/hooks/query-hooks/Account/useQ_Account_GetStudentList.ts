import baseAxios from '@/api/config/baseAxios'
import { useQuery, UseQueryOptions } from '@tanstack/react-query'
import { IAccount } from 'aq-fe-framework/interfaces'

interface IParams {
    params: {
        facultyId?: number
        isStudent?: boolean,
        isActive?: boolean,
        name?: string
        pageSize?: number
        pageNumber?: number
    }
    options?: Partial<UseQueryOptions<IAccount[], Error>>
}

export default function useQ_Account_GetStudentList({ params, options }: IParams) {
    const query = useQuery<IAccount[]>({
        queryKey: ["useQ_Account_GetStudentList", params],
        queryFn: async () => {
            const res = await baseAxios.get(`/Account/GetStudentList`, {
                params
            })
            return res.data.data
        },
        ...options
    })
    return query
}