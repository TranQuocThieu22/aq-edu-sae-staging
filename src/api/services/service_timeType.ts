import baseAxios from "@/api/config/baseAxios";
import { createBaseApi } from "aq-fe-framework/hooks";

const CONTROLLER = 'TimeType';

interface ItimeTypeDetails extends IBaseEntity {
    order?: number,
    startHour?: Date,
    minuteNumber?: number
}

interface I extends IBaseEntity {
    classPeriodAfternoon?: number,
    classPeriodEvening?: number,
    classPeriodMorning?: number,
    timeTypeDetails?: ItimeTypeDetails[]
}
export const service_timeType = {
    ...createBaseApi<I>(`${CONTROLLER}`, baseAxios),
}