import baseAxios from "@/api/config/baseAxios";
import {
    IActivityStandardInfo, IRanking, IRankingSchoolReport,
    IReportByFaculty, IReportCurrentPlan,
    IReportCurrentPlanDetailParams, IStudentRankingDetailParams,
    IStudentRankingHistoryByStudent, IStudentRankingHistoryByStudentParams,
    IStudentRankingInit, IStudentRankingInitParams, IStudentTracking
} from "@/interfaces/ranking";
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks";

const CONTROLLER = 'Ranking';

export interface IStudentTrackingParams extends IBaseBody {
    facultyId?: number;
    classid?: number;
    majorsId?: number;
}

export interface IReportByFacultyParams extends IBaseBody {
    facultyId?: number
}

export const service_ranking = {
    ...createBaseApi<IRanking>(`${CONTROLLER}`, baseAxios),

    // GetHistoryByStudent
    getHistoryByStudent: (params?: IStudentRankingHistoryByStudentParams) => {
        return baseAxios.get<MyApiResponse<IStudentRankingHistoryByStudent[]>>(`${CONTROLLER}/HistoryByStudent`, {
            params
        });
    },

    // GetStudentRankingInit
    getStudentRankingInit: (params?: IStudentRankingInitParams) => {
        return baseAxios.get<MyApiResponse<IStudentRankingInit>>(`${CONTROLLER}/StudentRankingInit`, {
            params
        });
    },

    // GetReportByFaculty
    getReportByFaculty: (params?: IReportByFacultyParams) => {
        return baseAxios.get<MyApiResponse<IReportByFaculty>>(`${CONTROLLER}/ReportByFaculty`, {
            params
        });
    },

    // GetReportCurrentPlan
    getReportCurrentPlan: (params?: IReportCurrentPlanDetailParams) => {
        return baseAxios.get<MyApiResponse<IReportCurrentPlan[]>>(`${CONTROLLER}/ReportCurrentPlan`, {
            params
        });
    },

    // GetSchoolReport
    getSchoolReport: () => {
        return baseAxios.get<MyApiResponse<IRankingSchoolReport>>(`${CONTROLLER}/SchoolReport`);
    },

    // StudentTracking
    getStudentTracking: (params?: IStudentTrackingParams) => {
        return baseAxios.get<MyApiResponse<IStudentTracking>>(`${CONTROLLER}/StudentTracking`, {
            params
        });
    },

    // StudentTrackingBySubLecturer
    getStudentTrackingBySubLecturer: (params?: IStudentTrackingParams) => {
        return baseAxios.get<MyApiResponse<IStudentTracking>>(`${CONTROLLER}/StudentTrackingBySubLecturer`, {
            params
        });
    },

    getStudentTrackingByLecturer: (params?: IStudentTrackingParams) => {
        return baseAxios.get<MyApiResponse<IStudentTracking>>(`${CONTROLLER}/StudentTrackingByLecturer`, {
            params
        });
    },

    // GetStudentRankingDetail
    getStudentRankingDetail: (params: IStudentRankingDetailParams) => {
        return baseAxios.get<MyApiResponse<IActivityStandardInfo[]>>(`${CONTROLLER}/StudentRankingDetail`, {
            params
        });
    },

}