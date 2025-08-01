import baseAxios from '@/api/config/baseAxios'
import { IActivityPlan } from '@/interfaces/activityPlan'
import { useQuery, UseQueryOptions } from '@tanstack/react-query'

interface IBody extends IBaseBody {
	standardId?: number,
	host?: string,
	facultyId?: number,
	searchText?: string,
	startDate?: string,
	endDate?: string,
}

export default function useQ_ActivityPlan_GetPlanActivityInit({ body, options }: { body?: IBody, options?: Partial<UseQueryOptions<IActivityPlan, Error>> } = {}) {
	const query = useQuery<IActivityPlan>({
		queryKey: ["useQ_ActivityPlan_GetPlanActivityInit", body],
		queryFn: async () => {
			const res = await baseAxios.post("/ActivityPlan/PlanActivityInit", body)
			return res.data.data;
		},
		...options,
	})
	return query
}