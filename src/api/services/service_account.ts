import baseAxios from "@/api/config/baseAxios"
import { IAccount, IStudentList } from "@/interfaces/account"
import { ICurrentUser } from "@/interfaces/currentUser"
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks"

const CONTROLLER = 'Account'


interface IParams extends IBaseBody {
    planId?: number,
    facultyId?: number,
    isStudent?: boolean,
    isActive?: boolean,
    name?: string,
}

export const service_account = {
    ...createBaseApi<IAccount>(`${CONTROLLER}`, baseAxios),

    //GetCurrentUser
    getCurrentUser: () => {
        return baseAxios.get<MyApiResponse<ICurrentUser>>(`${CONTROLLER}/GetCurrentUser`)
    },

    //GetStudentList
    getStudentList: (params: IParams) => {
        return baseAxios.get<MyApiResponse<IStudentList[]>>(`${CONTROLLER}/GetStudentList`, { params: params })
    },

    getAdminAccount: (params: IBaseBody) => {
        return baseAxios.get<MyApiResponse<IAccount[]>>(`${CONTROLLER}/GetAdminAccount`, { params: params })
    }
}
