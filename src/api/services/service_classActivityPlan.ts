import baseAxios from "@/api/config/baseAxios";
import { IClassActivityPlan, IClassSubjectLecturer } from "@/interfaces/classActivityPlan";
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks";

const CONTROLLER = 'ClassActivityPlan'

interface IParams extends IBaseBody {
    activityPlanId?: number,
    cols?: string
}

export const service_classActivityPlan = {
    ...createBaseApi<IClassActivityPlan>(`${CONTROLLER}`, baseAxios),

    getByActivityPlan: (params: IParams) => {
        return baseAxios.get<MyApiResponse<IClassActivityPlan[]>>(`${CONTROLLER}/getByActivityPlan`, {
            params: {
                ...params,
                cols: 'Class'
            }
        })
    },

    findByLecturer: (params: IParams) => {
        return baseAxios.get<MyApiResponse<IClassActivityPlan[]>>(`${CONTROLLER}/findByLecturer`, {
            params: {
                ...params,
                cols: 'Class'
            }
        })
    },

    findBySubLecturer: (params: IParams) => {
        return baseAxios.get<MyApiResponse<IClassSubjectLecturer[]>>(`${CONTROLLER}/findBySubLecturer`, {
            params: {
                ...params
            }
        })
    },
}
