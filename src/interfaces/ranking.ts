export interface IEvidence {
  eventName: string;
  eventCode: string;
  point: number;
  teacherPoint: number | null;
  schoolPoint: number | null;
  maxPoint: number;
  isApply: boolean;
}

export interface IActivityStandardInfo {
  standardId: number;
  standardName: string;
  standardMinPoint: number;
  standardMaxpoint: number;
  maxPoint: number;
  evidences: IEvidence[];
}

export interface IStudentRankingInit {
  totalPoint: number;
  rateName: string;
  activityStudentInfoViewModels: IActivityStandardInfo[];
}

export interface IStudentRankingInitParams {
  studentId: number;
  isPreview: boolean;
}

export interface IStandardPoint {
  standardOrder: number;
  standardPoint: number;
}

export interface IStudentRankingHistoryByStudentParams {
  studentId: number;
  activityPlanId?: number;
}

export interface IStudentRankingHistoryByStudent {
  activityPlanId: number;
  activityPlanName: string;
  studentRankingPoint: number;
  teacherRankingPoint: number | null;
  schoolRankingPoint: number | null;
  studentId: number;
  rateName: string;
  studentName: string | null;
  facultyName: string | null;
  standardPoints: IStandardPoint[];
}

export interface IRanking {
  activityPlanId?: number;
  activityPlanName?: string;
  studentRankingPoint?: number;
  teacherRankingPoint?: number;
  schoolRankingPoint?: number;
  studentId?: number;
  rateName?: string;
  studentName?: string;
  facultyName?: string;
  standardPoints?: IStandardPoint[];
}

export interface IStudentRankingDetailParams {
  studentId?: number;
  activityPlanId?: number;
}

export interface IRankingSchoolReport {
  overFiftyPointCount?: number;
  totalCount?: number;
  activityPlanName?: string;
  facultyReports?: IFacultyReport[];
  rateInfo?: IRateInfo[];
}

export interface IFacultyReport {
  facultyName?: string;
  facultyOverFiftyPointCount?: number;
  facultTotalCount?: number;
}
export interface IRateInfo {
  rateName?: string;
  from?: number;
  to?: number;
  count?: number;
}

export interface IReportCurrentPlan {
  activityPlanId: number;
  rateName: string;
  studentRankingPoint: number;
  standardPoints: IStandardPoint[];
  studentCode: number;
  studentId: number;
  studentName: string | null;
  schoolRankingPoint: number | null;
  teacherRankingPoint: number | null;
}

export interface IReportCurrentPlanDetailParams {
  facultyId: number | null;
  name: string | null;
  activityPlanId: number | null;
}

export interface IStudentTracking {
  overFiftyPointCount?: number;
  totalCount?: number;
  facultyName?: string;
  activityPlanName?: string;
  facultyReportDetails?: IFacultyReportDetail[];
  rateInfo?: IRateInfo[];
}
export interface IFacultyReportDetail {
  activityPlanId?: number;
  studentRankingPoint?: number;
  teacherRankingPoint?: number;
  schoolRankingPoint?: number;
  studentId?: number;
  studentCode?: string;
  studentName?: string;
  registrationPoint?: number;
  reviewedPoint?: number;
  completedPoint?: number;
  rateName?: string;
  standardPoints?: IStandardPoint[];
}

export interface IReportByFaculty {
  overFiftyPointCount?: number,
  totalCount?: number,
  facultyName?: string,
  activityPlanName?: string,
  facultyReportDetails?: IReportCurrentPlan[]
  rateInfo?: IRateInfo[];
}