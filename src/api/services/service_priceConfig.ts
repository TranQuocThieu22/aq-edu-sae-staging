import baseAxios from "@/api/config/baseAxios";
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks";

const CONTROLLER = 'PriceConfig';

interface Iprogram extends IBaseEntity {
}
interface Ibranch extends IBaseEntity {
}
interface Icourse extends IBaseEntity {
}
interface Iexam extends IBaseEntity {
}
export interface IPriceConfig extends IBaseEntity {
    type?: number,
    program?: Iprogram,
    branch?: Ibranch,
    course?: Icourse,
    exam?: Iexam,
    price?: number,
}

export const service_priceConfig = {
    ...createBaseApi<IPriceConfig>(`${CONTROLLER}`, baseAxios),

    // GetByType
    getByType: (type?: number) => {
        return baseAxios.post<MyApiResponse<IPriceConfig[]>>(`${CONTROLLER}/GetByType?type=${type}`)
    },
}