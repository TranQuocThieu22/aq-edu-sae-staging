import baseAxios from "@/api/config/baseAxios";
import { IActivityPlan } from "@/interfaces/activityPlan";
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks";

const CONTROLLER = 'ActivityPlan'

interface IBody extends IBaseBody {
    standardId?: number,
    host?: string,
    facultyId?: number,
    activityPlanId?: number,
    searchText?: string,
    isOrganization?: boolean;
    startDate?: string,
    endDate?: string,
}

export const service_activityPlan = {
    ...createBaseApi<IActivityPlan>(`${CONTROLLER}`, baseAxios),

    getActivityPlans: () => {
        return baseAxios.get<MyApiResponse<IActivityPlan[]>>(`${CONTROLLER}/GetActivityPlans`)
    },

    getFuturePlan: (body: IBody) => {
        return baseAxios.post<MyApiResponse<IActivityPlan[]>>(`${CONTROLLER}/FuturePlan`, body)
    },
    getExternalFuturePlan: (body: IBody) => {
        return baseAxios.post<MyApiResponse<IActivityPlan[]>>(`${CONTROLLER}/ExternalFuturePlan`, body)
    },

    getPlanActivityInit: (body: IBody) => {
        return baseAxios.post<MyApiResponse<IActivityPlan>>(`${CONTROLLER}/PlanActivityInit`, body)
    },
    setCurrent: (activitiPlanId: number) => {
        return baseAxios.post<MyApiResponse<IActivityPlan>>(`${CONTROLLER}/setCurrent?activitiPlanId=${activitiPlanId}`)
    },
}
