import baseAxios from "@/api/config/baseAxios";
import { createBaseApi } from "aq-fe-framework/hooks";

const CONTROLLER = 'CourseTimeCluster'

export const service_courseTimeCluster = {
    ...createBaseApi(`${CONTROLLER}`, baseAxios),
}
