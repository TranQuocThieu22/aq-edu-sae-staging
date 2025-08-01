export interface IFaculty extends IBaseEntity {
  hierarchyId?: number;
  aqFacultyId?: number | null;
  modifiedWhen?: string;
  modifiedBy?: number;
  modifiedFullName?: string;
}