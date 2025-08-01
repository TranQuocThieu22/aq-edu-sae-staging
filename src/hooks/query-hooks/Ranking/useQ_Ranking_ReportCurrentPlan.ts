import baseAxios from "@/api/config/baseAxios";
import { IReportCurrentPlan, IReportCurrentPlanDetailParams } from "@/interfaces/ranking";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

interface IParams {
  params: IReportCurrentPlanDetailParams
  options?: Partial<UseQueryOptions<IReportCurrentPlan[], Error>>
}

export default function useQ_Ranking_ReportCurrentPlan({ params, options }: IParams) {
  const query = useQuery<IReportCurrentPlan[]>({
    queryKey: ["useQ_Ranking_ReportCurrentPlan", params],
    queryFn: async () => {
      const res = await baseAxios.get(`/Ranking/ReportCurrentPlan`, {
        params
      });
      return res.data.data;
    },
    ...options
  });

  return query;
}