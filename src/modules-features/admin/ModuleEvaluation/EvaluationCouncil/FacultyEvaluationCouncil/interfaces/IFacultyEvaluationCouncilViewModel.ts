import { IFacultyReportDetail, IRateInfo, IStudentTracking } from "@/interfaces/ranking";

export interface IFacultyEvaluationCouncilViewModel extends IStudentTracking {
    isProcessing?: boolean;
    validationErrors?: Record<string, string>;
}

export interface IFacultyEvaluationCouncilReportInfoViewModel extends IFacultyReportDetail {
}

export interface IFacultyEvaluationCouncilTrackingInfoViewModel extends IStudentTracking {
}

export interface IFacultyEvaluationCouncilChartData {
    rateInfo: IRateInfo[];
    totalCount: number;
    chartType: 'pie' | 'bar' | 'line';
    colors?: string[];
}

export interface IFacultyEvaluationCouncilTableFilterState {
    facultyId?: number;
    rateId?: number;
    searchText?: string;
    pointRange?: {
        minPoint?: number;
        maxPoint?: number;
    };
    dateRange?: {
        startDate?: Date;
        endDate?: Date;
    };
}

export interface IFacultyEvaluationCouncilPrintConfig {
    title: string;
    fields: Array<{
        header: string;
        fieldName: string;
        formatFunction?: (value: any, row: any) => string;
    }>;
    showRowNumbers: boolean;
    orientation?: 'portrait' | 'landscape';
} 