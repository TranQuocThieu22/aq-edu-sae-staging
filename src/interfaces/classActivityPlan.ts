import { IClass } from "./class";

export interface IClassActivityPlan extends IBaseEntity {
    classId?: number;
    activityPlanId?: number;
    startRegistration?: Date;
    endRegistration?: Date;
    lecturerId?: number;
    class?: IClass;
    userId?:number;
    subLecturerId?:number
}

export interface IClassSubjectLecturer extends IBaseEntity {
    aqClassId: number;
    majorsId: number;
    majors: null;
    concurrencyStamp: string;
    isEnabled: boolean;
    modifiedWhen: string;
    modifiedBy: string;
    modifiedFullName: string;
}