import baseAxios from '@/api/config/baseAxios'
import { IEventComplaint } from '@/interfaces/eventComplaint'
import { useQuery, UseQueryOptions } from '@tanstack/react-query'

interface IParams {
    facultyId?: number
    status?: number
}

export default function useQ_EventComplaint_GetEventComplaint({ params, options }: { params?: IParams, options?: Partial<UseQueryOptions<IEventComplaint[], Error>> } = {}) {
    const query = useQuery<IEventComplaint[]>({
        queryKey: ["useQ_EventComplaint_GetEventComplaint"],
        queryFn: async () => {
            const res = await baseAxios.get("/Eventcomplaint/GetEventComplaint", {
                params
            })
            return res.data.data
        },
        ...options
    })
    return query
}
