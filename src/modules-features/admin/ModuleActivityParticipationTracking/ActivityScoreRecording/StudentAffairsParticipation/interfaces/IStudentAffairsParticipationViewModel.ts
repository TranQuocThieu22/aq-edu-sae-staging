import { IEvent } from '@/interfaces/event';
import { IStudentEvent } from '@/interfaces/StudentEvent';

export interface IStudentAffairsParticipationEventViewModel extends IEvent {
    isProcessing?: boolean;
    validationErrors?: Record<string, string>;
}

export interface IStudentAffairsParticipationParticipationViewModel extends IStudentEvent {
    isProcessing?: boolean;
    validationErrors?: Record<string, string>;
}

export interface IStudentAffairsParticipationEventInfoViewModel extends IEvent {
}

export interface IStudentAffairsParticipationParticipationInfoViewModel extends IStudentEvent {
}

export interface IStudentAffairsParticipationFileUploadResult {
    fileName: string;
    fileExtension: string;
    fileBase64String: string;
    uploadStatus: 'pending' | 'uploading' | 'success' | 'error';
    errorMessage?: string;
}

export interface IStudentAffairsParticipationQRCodeData {
    eventId: number;
    qrTime: string;
    expiresIn: number;
    qrUrl: string;
    isExpired: boolean;
}

export interface IStudentAffairsParticipationImportedData {
    studentId: number;
    studentName: string;
    point: number;
    isValid: boolean;
    validationErrors?: string[];
    rowIndex: number;
}

export interface IStudentAffairsParticipationTableFilterState {
    standardId?: number;
    hostId?: number;
    isCompleted?: boolean;
    searchText?: string;
    dateRange?: {
        startDate?: Date;
        endDate?: Date;
    };
}

export interface IStudentAffairsParticipationImportFormData {
    importedData: IStudentAffairsParticipationImportedData[];
    totalRows: number;
    validRows: number;
    invalidRows: number;
    isProcessing: boolean;
} 