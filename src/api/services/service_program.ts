import baseAxios from "@/api/config/baseAxios";
import { createBaseApi } from "aq-fe-framework/hooks";

const CONTROLLER = 'Program';

export const service_program = {
    ...createBaseApi<IBaseEntity>(`${CONTROLLER}`, baseAxios),
}