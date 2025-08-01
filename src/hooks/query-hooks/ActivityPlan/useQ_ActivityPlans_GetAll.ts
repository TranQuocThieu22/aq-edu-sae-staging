import baseAxios from "@/api/config/baseAxios"
import { IActivityPlan } from "@/interfaces/activityPlan"
import { useQuery } from "@tanstack/react-query"

export default function useQ_ActivityPlan_GetAll() {
  const query = useQuery<IActivityPlan[]>({
    queryKey: ["useQ_Address_GetAll"],
    queryFn: async () => {
      const res = await baseAxios.get("/ActivityPlan/GetActivityPlans")
      return res.data.data
    }
  })
  return query
}