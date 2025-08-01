import baseAxios from "@/api/config/baseAxios"
import { IAddress } from "@/interfaces/address"
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks"

const CONTROLLER = 'Address'

interface IParams {
    name?: string
    isInsiteSchool?: boolean
}

export const service_address = {
    ...createBaseApi<IAddress>(`${CONTROLLER}`, baseAxios),

    findbyInsiteSchool: (params: IParams) => {
        return baseAxios.get<MyApiResponse<IAddress[]>>(`${CONTROLLER}/FindbyInsiteSchool`, { params })
    }
}
