import baseAxios from "@/api/config/baseAxios";
import { IStandard } from "@/interfaces/standard";
import { createBaseApi } from "aq-fe-framework/hooks";

const CONTROLLER = 'Standard';

export const service_standard = {
    ...createBaseApi<IStandard>(`${CONTROLLER}`, baseAxios),
}