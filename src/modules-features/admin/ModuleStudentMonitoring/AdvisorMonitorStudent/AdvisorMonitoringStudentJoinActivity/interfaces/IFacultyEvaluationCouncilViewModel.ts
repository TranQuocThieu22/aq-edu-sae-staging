import { IStudentTracking } from "@/interfaces/ranking";

export interface IFacultyEvaluationCouncilViewModel extends IStudentTracking {
    isProcessing?: boolean;
    validationErrors?: Record<string, string>;
}