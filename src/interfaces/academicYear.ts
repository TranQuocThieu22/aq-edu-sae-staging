import { IActivityPlan } from "./activityPlan";

export interface IAcademicYear extends IBaseEntity {
  numberOfSemester: number;
  isCurrent: boolean;
  administrativeYearStart: string | null;
  administrativeYearEnd: string | null;
  academicYearStart: string | null;
  academicYearEnd: string | null;
  activityPlanInfos: IActivityPlan[];
  modifiedWhen: string;
  modifiedBy: number;
  modifiedFullName: string;
}