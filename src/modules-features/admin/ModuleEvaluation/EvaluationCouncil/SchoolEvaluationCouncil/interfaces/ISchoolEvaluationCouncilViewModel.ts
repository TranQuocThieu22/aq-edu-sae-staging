import { IFacultyReport, IRankingSchoolReport, IRateInfo } from "@/interfaces/ranking";

export interface ISchoolEvaluationCouncilViewModel extends IRankingSchoolReport {
    isProcessing?: boolean;
    validationErrors?: Record<string, string>;
}

export interface ISchoolEvaluationCouncilFacultyInfoViewModel extends IFacultyReport {
}

export interface ISchoolEvaluationCouncilReportInfoViewModel extends IRankingSchoolReport {
}

export interface ISchoolEvaluationCouncilChartData {
    rateInfo: IRateInfo[];
    totalCount: number;
    chartType: 'pie' | 'bar' | 'line';
    colors?: string[];
}

export interface ISchoolEvaluationCouncilTableFilterState {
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

export interface ISchoolEvaluationCouncilPrintConfig {
    title: string;
    fields: Array<{
        header: string;
        fieldName: string;
        formatFunction?: (value: any, row: any) => string;
    }>;
    showRowNumbers: boolean;
    orientation?: 'portrait' | 'landscape';
}

export interface ISchoolEvaluationCouncilFacultyStatistics {
    facultyName: string;
    totalStudents: number;
    qualifiedStudents: number;
    percentage: number;
    rateDistribution: {
        rateName: string;
        count: number;
        percentage: number;
    }[];
} 