import { IFaculty } from "./faculty";

export interface IMajors extends IBaseEntity {
  aqMajorsId?: number;
  facultyId?: number;
  faculty?: IFaculty | null;
}