import baseAxios from "@/api/config/baseAxios"
import { IClassActivityPlan } from "@/interfaces/classActivityPlan"
import { StudentActivityPlan } from "@/interfaces/StudentActivityPlan"
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks"

const CONTROLLER = 'StudentActivityPlan'

interface IParams extends IBaseBody {
    activityPlanId?: number,
    cols?: string,
}

export const service_studentActivityPlan = {
    ...createBaseApi<IClassActivityPlan>(`${CONTROLLER}`, baseAxios),

    findbyActivityPlan: (params?: IParams) => {
        return baseAxios.get<MyApiResponse<StudentActivityPlan[]>>(`${CONTROLLER}/findbyActivityPlan`, { params: params });
    }
}
