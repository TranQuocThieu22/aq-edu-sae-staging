import baseAxios from "@/api/config/baseAxios";
import { IClass } from "@/interfaces/class";
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks";

const CONTROLLER = 'Class'

interface IParams extends IBaseBody {
    searchText?: string
}

export const service_class = {
    ...createBaseApi<IClass>(`${CONTROLLER}`, baseAxios),

    findBy: (params: IParams) => {
        return baseAxios.get<MyApiResponse<IClass[]>>(`${CONTROLLER}/FindBy`, { params })
    }
}
