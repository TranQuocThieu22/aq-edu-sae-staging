import baseAxios from "@/api/config/baseAxios";
import { IStudentTracking } from "@/interfaces/ranking";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

interface IParams {
  facultyId?: number
  classid?: number
  majorsId?: number
  pageNumber?: number
  pageSize?: number
}

export default function useQ_Ranking_StudentTracking({ params, options }: { params?: IParams, options?: Partial<UseQueryOptions<IStudentTracking, Error>> } = {}) {
  const query = useQuery<IStudentTracking>({
    queryKey: ["use_Ranking_StudentTracking", params],
    queryFn: async () => {
      const res = await baseAxios.get(`/Ranking/StudentTracking`, { params });
      return res.data.data;
    },
    ...options
  });

  return query;
}