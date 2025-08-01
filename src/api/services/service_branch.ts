import baseAxios from "@/api/config/baseAxios";
import { createBaseApi } from "aq-fe-framework/hooks";

const CONTROLLER = 'Branch'

export const service_branch = {
    ...createBaseApi<IBranch>(`${CONTROLLER}`, baseAxios),
}
