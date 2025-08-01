import { IMajors } from "./majors";

export interface IClass extends IBaseEntity {
  aqClassId?: number;
  majorsId?: number;
  majors?: IMajors;
}