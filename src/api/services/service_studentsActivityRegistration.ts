import baseAxios from "@/api/config/baseAxios";
import { IStudentEvent } from "@/interfaces/StudentEvent";
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks";

const CONTROLLER = 'StudentsActivityRegistration';

interface IParams {
    eventId?: number
}

interface IParamGetByStudent {
    studentId?: number
    standardId?: number
}

export const service_studentsActivityRegistration = {
    ...createBaseApi<IStudentEvent>(`${CONTROLLER}`, baseAxios),

    // GetByEvent
    getByEvent: (params?: IParams) => {
        return baseAxios.get<MyApiResponse<IStudentEvent[]>>(`${CONTROLLER}/Getby?eventid=${params?.eventId}`);
    },

    // GetByStudent
    getByStudent: (params?: IParamGetByStudent) => {
        return baseAxios.get<MyApiResponse<IStudentEvent[]>>(`${CONTROLLER}/GetByStudent`, {
            params
        });
    }
}