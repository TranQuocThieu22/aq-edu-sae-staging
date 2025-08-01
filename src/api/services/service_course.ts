import baseAxios from "@/api/config/baseAxios";
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks";

const CONTROLLER = 'Course'

export interface ICourse_GetStudent extends IBaseEntity {
    user: IUser
    courseSection?: ICourseSection
    courseTimeCluster?: ICourseTimeClusters
    receiptType?: number
    receiptCode?: string
    receiptPrice?: string
    receiptLink?: string
    isCheck?: boolean
    note?: string
}

interface IBody extends IBaseBody {
    courseSectionId?: number
    courseTimeCluster?: ICourseTimeClusters
}

interface IParams extends IBaseBody {
    searchText?: string
}

export const service_course = {
    ...createBaseApi<ICourse>(`${CONTROLLER}`, baseAxios),

    get: (params: IParams) => {
        return baseAxios.get<MyApiResponse<ICourse[]>>(`${CONTROLLER}/Get`, { params })
    },

    getStudent: (body: IBody) => {
        return baseAxios.post<MyApiResponse<ICourse_GetStudent[]>>(`${CONTROLLER}/GetStudent`, body)
    }
}
