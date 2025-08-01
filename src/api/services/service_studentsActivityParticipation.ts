import baseAxios from "@/api/config/baseAxios";
import { IStudentEvent } from "@/interfaces/StudentEvent";
import { IStudentpaticipanThroughQRParams } from "@/interfaces/studentsActivityParticipation";
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks";

const CONTROLLER = 'StudentsActivityParticipation';

interface IGetByLeturerParams {
    eventId: number;
    classId?: number;
}

export const service_studentsActivityParticipation = {
    ...createBaseApi<IStudentEvent>(`${CONTROLLER}`, baseAxios),

    // GetBy
    getBy: (params?: string) => {
        return baseAxios.get<MyApiResponse<IStudentEvent[]>>(`${CONTROLLER}/Getby${params}`);
    },

    // GetStudentpaticipanThroughQR
    getStudentpaticipanThroughQR: (params: IStudentpaticipanThroughQRParams) => {
        return baseAxios.post<MyApiResponse<any>>(
            `${CONTROLLER}/StudentpaticipanThroughQR?eventId=${params.eventId}&qrTime=${params.qrTime}`
        );
    },

    getByLeturer: (params: IGetByLeturerParams) => {
        return baseAxios.get<MyApiResponse<IStudentEvent[]>>(`${CONTROLLER}/GetByLeturer`, {
            params: {
                ...params,
                cols: 'Class'
            }
        });
    },

    getBySubLeturer: (params: IGetByLeturerParams) => {
        return baseAxios.get<MyApiResponse<IStudentEvent[]>>(`${CONTROLLER}/getBySubLeturer`, {
            params: {
                ...params,
                cols: 'Class'
            }
        });
    }
}

