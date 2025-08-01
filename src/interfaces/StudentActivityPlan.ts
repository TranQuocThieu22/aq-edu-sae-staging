import { IStudentList } from "./account";

export interface StudentActivityPlan extends IBaseEntity {
    createdWhen?: string,
    createdBy?: string,
    modifiedWhen?: string,
    modifiedBy?: string,
    userId: number,
    activityPlanId: number,
    user?: IStudentList,
    subLecturerId?: number
}
