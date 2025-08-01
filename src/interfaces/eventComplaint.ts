export interface IEventComplaint extends IBaseEntity {
    eventCode?: string;
    eventName?: string;
    description?: string;
    note?: string;
    point?: number;
    complaintPoint?: number;
    newPoint?: number;
    status?: number;
    path?: string;
    studentId: number;
    studentName?: string;
    studentCode?: string;
    facultyName?: string;
    standardName?: string;
    standardCode?: string;
    nguoiCapNhat?: string;
    ngayCapNhat?: Date;
}