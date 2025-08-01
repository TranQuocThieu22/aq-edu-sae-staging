import baseAxios from "@/api/config/baseAxios";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

interface EventData {
    host?: number;
    hostName?: string;
    startDate?: Date;
    endDate?: Date;
    maxPoint?: number;
    minPoint?: number;
    standardId?: number;
    note?: string;
    isNoted?: boolean;
    address?: number;
    addressName?: string;
    quantity?: number;
    facultyId?: number;
    isRequired?: boolean;
    isCompleted?: boolean;
    registrationCount?: number;
    participationCount?: number;
    standardName?: string;
    standardCode?: string;
    facultyName?: string | null;
    completedBy: number | null;
    completedName: string | null;
    reviewdName: string | null;
    reviewdBy: number | null;
    session: number | null;
    isTemplate: boolean | null;
    eventGroupId: number | null;
    eventGroupName: string | null;
    proofPath: string | null;
    standard: any | null;
    id?: number;
    code?: string;
    name?: string;
    concurrencyStamp: string | null;
    isEnabled: boolean | null;
}

export default function useQ_Event_GetAll({ options }: { options?: Partial<UseQueryOptions<EventData[], Error>> } = {}) {
    const query = useQuery<EventData[]>({
        queryKey: ["useQ_Event_GetAll"],
        queryFn: async () => {
            const res = await baseAxios.get("/Event/GetAll")
            return res.data.data
        },
        ...options
    })
    return query
}