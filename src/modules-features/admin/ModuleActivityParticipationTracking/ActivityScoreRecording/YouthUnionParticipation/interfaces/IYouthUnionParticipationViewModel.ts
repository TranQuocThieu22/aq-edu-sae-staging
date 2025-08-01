import { IEvent } from '@/interfaces/event';
import { IStudentEvent } from '@/interfaces/StudentEvent';

export interface IYouthUnionParticipationEventViewModel extends IEvent {
    isProcessing?: boolean;
    validationErrors?: Record<string, string>;
}

export interface IYouthUnionParticipationParticipationViewModel extends IStudentEvent {
    isProcessing?: boolean;
    validationErrors?: Record<string, string>;
}

export interface IYouthUnionParticipationEventInfoViewModel extends IEvent {
}

export interface IYouthUnionParticipationParticipationInfoViewModel extends IStudentEvent {
}

export interface IYouthUnionParticipationFileUploadResult {
    fileName: string;
    fileExtension: string;
    fileBase64String: string;
    uploadStatus: 'pending' | 'uploading' | 'success' | 'error';
    errorMessage?: string;
}

export interface IYouthUnionParticipationQRCodeData {
    eventId: number;
    qrTime: string;
    expiresIn: number;
    qrUrl: string;
    isExpired: boolean;
}

export interface IYouthUnionParticipationImportedData {
    studentId: number;
    studentName: string;
    point: number;
    isValid: boolean;
    validationErrors?: string[];
    rowIndex: number;
}

export interface IYouthUnionParticipationTableFilterState {
    standardId?: number;
    hostId?: number;
    isCompleted?: boolean;
    searchText?: string;
    dateRange?: {
        startDate?: Date;
        endDate?: Date;
    };
}

export interface IYouthUnionParticipationImportFormData {
    importedData: IYouthUnionParticipationImportedData[];
    totalRows: number;
    validRows: number;
    invalidRows: number;
    isProcessing: boolean;
}

export interface IYouthUnionParticipationRegistrationData {
    id?: number;
    studentId?: number;
    studentName?: string;
    eventId?: number;
    registrationDate?: Date;
    isActive?: boolean;
} 