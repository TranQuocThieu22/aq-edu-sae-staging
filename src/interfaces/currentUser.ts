
interface IRole extends IBaseEntity {
  aqModuleId?: number;
  createdWhen?: Date | null;
  createdBy?: number | null;
  modifiedWhen?: Date | null;
  modifiedBy?: number;
}

interface ICurrentUser extends IUser {
  isBlocked?: boolean;
  roleId?: number;
  address?: string;
  avatarPath?: string;
  fullName?: string;
  facultyId?: number;
  facultyName?: string;
  classId?: number | null;
  majorsId?: number | null;
  workingUnitId?: number | null;
  workingUnitName?: string | null;
  educationLevel?: string | null;
  modifiedBy?: number;
  coeClassId?: number;
  modifiedWhen?: Date;
  roles?: IRole[];
}

export type { ICurrentUser, IRole };

