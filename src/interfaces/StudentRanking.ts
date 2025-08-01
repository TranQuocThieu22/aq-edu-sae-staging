export interface IStudentRanking extends IBaseEntity {
    totalPoint: number;
    rateName: string;
    activityStudentInfoViewModels: IActivityStudentInfoViewModel[];
}

interface IActivityStudentInfoViewModel {
    standardId: number;
    standardName: string;
    standardMinPoint: number;
    standardMaxpoint: number;
    maxPoint: number;
    evidences: IEvidences[];
}

interface IEvidences {
    eventName: string;
    eventCode: string;
    point: number;
    teacherPoint: number | null;
    schoolPoint: number | null;
    maxPoint: number;
    isApply: boolean;
}