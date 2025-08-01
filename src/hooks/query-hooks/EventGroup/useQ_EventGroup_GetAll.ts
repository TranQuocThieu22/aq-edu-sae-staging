import baseAxios from "@/api/config/baseAxios";
import { IEventGroup } from "@/interfaces/eventGroup";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

export default function useQ_EventGroup_GetAll({ options }: { options?: Partial<UseQueryOptions<IEventGroup[], Error>> } = {}) {
    const query = useQuery<IEventGroup[]>({
        queryKey: ["useQ_EventGroup_GetAll"],
        queryFn: async () => {
            const res = await baseAxios.get("/EventGroup/GetAll")
            return res.data.data
        },
        ...options
    })
    return query
}