import baseAxios from "@/api/config/baseAxios";
import { IStudentRankingHistoryByStudent, IStudentRankingHistoryByStudentParams } from "@/interfaces/ranking";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

interface IParams {
  params: IStudentRankingHistoryByStudentParams
  options?: Partial<UseQueryOptions<IStudentRankingHistoryByStudent[], Error>>
}

export default function useQ_HistoryByStudent({ params, options }: IParams) {
  const query = useQuery<IStudentRankingHistoryByStudent[]>({
    queryKey: ["useQ_HistoryByStudent", params],
    queryFn: async () => {
      const res = await baseAxios.get(`/Ranking/HistoryByStudent`, {
        params
      });
      return res.data.data;
    },
    ...options
  });

  return query;
}