'use client';
import baseAxios from "@/api/config/baseAxios";
import { IEventComplaint } from "@/interfaces/eventComplaint";
import { useQuery } from "@tanstack/react-query";

export default function useQ_StudentEventComplaint() {
  const query = useQuery<IEventComplaint[]>({
    queryKey: ['useQ_StudentEventComplaint'],
    queryFn: async () => {
      const result = await baseAxios.get(`/api/EventComplaint/GetByStudentId`);
      return result.data.data || [];
    },
  });

  return query;
}
