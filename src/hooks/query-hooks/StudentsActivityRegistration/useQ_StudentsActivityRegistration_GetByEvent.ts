import baseAxios from "@/api/config/baseAxios"
import { IStudentEvent } from "@/interfaces/StudentEvent"
import { useQuery, UseQueryOptions } from "@tanstack/react-query"

interface IParams {
    eventId?: number
}

export default function useQ_StudentsActivityRegistration_GetByEvent({
    params,
    options,
}: {
    params?: IParams,
    options?: Partial<UseQueryOptions<IStudentEvent[], Error>>,
} = {},) {
    const query = useQuery<IStudentEvent[]>({
        queryKey: [`useQ_StudentsActivityRegistration_GetByEvent`, params],
        queryFn: async () => {
            const res = await baseAxios.get(`/StudentsActivityRegistration/Getby?eventid=${params?.eventId}`)
            return res.data.data
        },
        ...options
    })
    return query
}