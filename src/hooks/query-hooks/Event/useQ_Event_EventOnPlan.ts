import baseAxios from '@/api/config/baseAxios';
import { IEvent } from '@/interfaces/event';
import { useQuery } from '@tanstack/react-query';

interface IBody extends IBaseBody {
    standardId?: number,
    host?: number,
    facultyId?: number,
    startDate?: string,
    endDate?: string,
    isOrganization: boolean,
    pageNumber?: number,
    pageSize?: number
}

export default function useQ_Event_EventOnPlan({ body }: { body: IBody }) {
    const query = useQuery<IEvent[]>({
        queryKey: ["useQ_Event_EventOnPlan", body],
        queryFn: async () => {
            const res = await baseAxios.post("/Event/EventOnPlan", body)
            return res.data.data
        }
    })
    return query
}