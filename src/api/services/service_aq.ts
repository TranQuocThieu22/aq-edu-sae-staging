import baseAxios from "@/api/config/baseAxios"
import { IAddress } from "@/interfaces/address"
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks"

const CONTROLLER = 'AQ'

export const service_aq = {
    ...createBaseApi<IAddress>(`${CONTROLLER}`, baseAxios),

    getAQSyncDataHistory: (params: IBaseBody) => {
        return baseAxios.get<MyApiResponse<IAddress[]>>(`${CONTROLLER}/AQSyncDataHistory`, { params })
    }
}
