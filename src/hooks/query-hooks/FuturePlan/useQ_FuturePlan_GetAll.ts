import baseAxios from "@/api/config/baseAxios";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

interface I {
    id?: number;
    code?: string;
    name?: string;
    concurrencyStamp?: string;
    events?: Array<any>
    nguoiCapNhat?: string;
    ngayCapNhat?: Date | undefined;
}

export default function useQ_FuturePlan_GetAll({ options }: { options?: Partial<UseQueryOptions<I[], Error>> } = {}) {
    const query = useQuery<I[]>({
        queryKey: ["useQ_FuturePlan_GetAll"],
        queryFn: async () => {
            const res = await baseAxios.post("/ActivityPlan/FuturePlan")
            return res.data.data
        },
        ...options
    })
    return query
}