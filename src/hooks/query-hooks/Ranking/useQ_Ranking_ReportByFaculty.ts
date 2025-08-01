import baseAxios from "@/api/config/baseAxios";
import { IReportByFaculty } from "@/interfaces/ranking";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

interface IParams {
  facultyId?: number
  pageSize?: number
  pageNumber?: number
}

export default function useQ_Ranking_ReportByFaculty({ params, options }: {
  params: IParams,
  options?: Partial<UseQueryOptions<IReportByFaculty, Error>>
}) {
  const query = useQuery<IReportByFaculty>({
    queryKey: ["useQ_Ranking_ReportByFaculty", params],
    queryFn: async () => {
      const res = await baseAxios.get(`/Ranking/ReportByFaculty`, {
        params
      });
      return res.data.data;
    },
    ...options
  });

  return query;
}