import baseAxios from "@/api/config/baseAxios";
import { IActivityPlan } from "@/interfaces/activityPlan";
import { useQuery } from "@tanstack/react-query";

export interface IBody {
  standardId?: number;
  host?: number;
  searchText?: string;
  facultyId?: number;
  startDate?: Date;
  endDate?: Date;
  isOrganization?: boolean;
  pageNumber?: number;
  pageSize?: number;
}


export default function useQ_ActivityPlan_FuturePlan({ body }: { body?: IBody } = {}) {
  const query = useQuery<IActivityPlan[]>({
    queryKey: ["useQ_ActivityPlan_FuturePlan", body],
    queryFn: async () => {
      const res = await baseAxios.post("/ActivityPlan/FuturePlan", body)
      return res.data.data
    },
  })
  return query
}