import { IEvent } from "./event";

export interface IActivityPlan extends IBaseEntity {
    hierarchyId?: number;
    hierarchy?: string;
    facultyId?: number;
    faculty?: string;
    academicYearId?: number;
    startDate?: string;
    endDate?: string;
    isCurrent?: boolean;
    events?: IEvent[];
    approvalStatus?: number
}
