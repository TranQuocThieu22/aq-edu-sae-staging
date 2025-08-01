'use client';
import baseAxios from "@/api/config/baseAxios";
import { ICurrentUser } from "@/interfaces/currentUser";
import { useQuery } from "@tanstack/react-query";

export default function useQ_Account_GetCurrentUser() {
  const query = useQuery<ICurrentUser>({
    queryKey: ['currentUser'],
    queryFn: async () => {
      const result = await baseAxios.get("/Account/GetCurrentUser");
      return result.data.data || [];
    },
  });

  return query;
}
