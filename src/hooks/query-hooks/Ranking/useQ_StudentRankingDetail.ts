import baseAxios from "@/api/config/baseAxios";
import { IActivityStandardInfo, IStudentRankingDetailParams } from "@/interfaces/ranking";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

interface IParams {
  params: IStudentRankingDetailParams
  options?: Partial<UseQueryOptions<IActivityStandardInfo[], Error>>
}

export default function useQ_StudentRankingDetail({ params, options }: IParams) {
  const query = useQuery<IActivityStandardInfo[]>({
    queryKey: ["useQ_StudentRankingDetail", params],
    queryFn: async () => {
      const res = await baseAxios.get(`/Ranking/StudentRankingDetail`, {
        params
      });
      return res.data.data;
    },
    ...options
  });

  return query;
}