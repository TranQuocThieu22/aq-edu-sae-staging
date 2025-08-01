import baseAxios from "@/api/config/baseAxios";
import { createBaseApi } from "aq-fe-framework/hooks";

const CONTROLLER = 'SystemParameter';

export interface ISystemParameter extends IBaseEntity {
    value?: number;
}

export const service_systemParameter = {
    ...createBaseApi<ISystemParameter>(`${CONTROLLER}`, baseAxios),
}