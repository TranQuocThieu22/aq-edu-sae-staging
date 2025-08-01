import { IEvent } from "./event";

export interface IStudentEvent extends IBaseEntity {
    studentId?: number;
    eventId?: number;
    point?: number;
    event?: IEvent;
    studentName?: string;
    isRegistration?: boolean,
    isParticipation?: boolean,
    activityPlanId?: number,
    modifiedWhen?: string,
    modifiedFullName?: number,
    modifiedBy?: number,

    dateOfBirth?: string,
    gender?: number,
}