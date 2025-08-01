'use client';
import baseAxios from "@/api/config/baseAxios";
import { IEvent } from "@/interfaces/event";
import { useQuery, UseQueryOptions } from "@tanstack/react-query";

interface IParams {
  standardId?: number
  pageNumber?: number
  pageSize?: number
}

export default function useQ_Event_EventRequired({ params, options }: { params?: IParams, options?: Partial<UseQueryOptions<IEvent[], Error>> } = {}) {
  const query = useQuery<IEvent[]>({
    queryKey: ['eventRequired', params],
    queryFn: async () => {
      const result = await baseAxios.get(`/Event/eventRequired`, { params });
      return result.data.data || [];
    },
    ...options
  })
  return query;
}