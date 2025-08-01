import baseAxios from '@/api/config/baseAxios';
import { useQuery } from '@tanstack/react-query';

export default function useQ_ScoreTransform_GetAll() {
  const query = useQuery<IScoreTransform[]>({
    queryKey: ["useQ_ScoreTransform_GetAll"],
    queryFn: async () => {
      const res = await baseAxios.get("/ScoreTransform/GetAll");
      return res.data.data;
    },
  });
  return query;
}