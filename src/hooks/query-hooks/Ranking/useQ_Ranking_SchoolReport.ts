import baseAxios from "@/api/config/baseAxios";
import { IRankingSchoolReport } from "@/interfaces/ranking";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

export default function useQ_Ranking_SchoolReport({ options }: { options?: Partial<UseQueryOptions<IRankingSchoolReport, Error>> } = {}) {
    const query = useQuery<IRankingSchoolReport>({
        queryKey: ["use_Ranking_SchoolReport"],
        queryFn: async () => {
            const res = await baseAxios.get(`/Ranking/SchoolReport`);
            return res.data.data;
        },
        ...options
    });

    return query;
}