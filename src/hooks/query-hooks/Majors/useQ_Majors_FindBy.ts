import baseAxios from "@/api/config/baseAxios";
import { IMajors } from "@/interfaces/majors";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

interface IParams {
  searchText?: string
  pageSize?: number
  pageNumber?: number
}

export default function useQ_Majors_FindBy({ params, options }: { params?: IParams, options?: Partial<UseQueryOptions<IMajors[], Error>> } = {}) {
  const query = useQuery<IMajors[]>({
    queryKey: ["useQ_Majors_FindBy", params],
    queryFn: async () => {
      const res = await baseAxios.get(`/Majors/Findby`, { params });
      return res.data.data;
    },
    ...options
  });

  return query;
}