import baseAxios from "@/api/config/baseAxios";
import { createBaseApi } from "aq-fe-framework/hooks";

const CONTROLLER = 'ScoreTransform';

export const service_scoreTransform = {
    ...createBaseApi<IScoreTransform>(`${CONTROLLER}`, baseAxios),
}