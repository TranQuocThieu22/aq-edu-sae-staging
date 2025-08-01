import baseAxios from "@/api/config/baseAxios";
import { IClass } from "@/interfaces/class";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

interface IParams {
  searchText?: string
  pageSize?: number
  pageNumber?: number
}

export default function useQ_Class_FindBy({ params, options }: { params?: IParams, options?: Partial<UseQueryOptions<IClass[], Error>> } = {}) {
  const query = useQuery<IClass[]>({
    queryKey: ["useQ_Class_FindBy", params],
    queryFn: async () => {
      const res = await baseAxios.get(`/Class/Findby`, { params });
      return res.data.data;
    },
    ...options
  });

  return query;
}