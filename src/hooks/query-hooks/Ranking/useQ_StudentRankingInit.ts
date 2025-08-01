import baseAxios from "@/api/config/baseAxios";
import { IStudentRankingInit, IStudentRankingInitParams } from "@/interfaces/ranking";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

interface IParams {
  params: IStudentRankingInitParams
  options?: Partial<UseQueryOptions<IStudentRankingInit, Error>>
}

export default function useQ_StudentRankingInit({ params, options }: IParams) {
  const { studentId, isPreview } = params;

  const query = useQuery<IStudentRankingInit>({
    queryKey: ["useQ_StudentRankingInit", studentId, isPreview],
    queryFn: async () => {
      const res = await baseAxios.get(`/Ranking/StudentRankingInit?studentId=${studentId}&isPreview=${isPreview}`);
      return res.data.data;
    },
    ...options
  });

  return query;
}
