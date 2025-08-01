import { IBaseEntity } from "aq-fe-framework/interfaces";

export interface IStudentAffairsOfficeActivityViewModel extends IBaseEntity {
    quantity?: number; // SLSV dự kiến
    minPoint?: number; // Điểm tối thiểu
    maxPoint?: number; // Điểm tối đa

    startDate?: string; // Thoi gian bat dau
    endDate?: string; // Thoi gian ket thuc

    isTemplate?: boolean;
    isCompleted?: boolean;
    isRequired?: boolean;

    standardId?: number // Mã điều
    eventGroupId?: number // Hoạt động
    facultyId?: number // Đối tương SV
    futurePlanId?: number // Mã hoạt động tương lai
    address?: number // Địa điểm tổ chức
    host?: number; // Đơn vị tổ chức
    reviewedBy?: number; // Đơn vị ghi nhận
    completedBy?: number; // Đơn vị công nhận
    session?: number,
    source?: number // Nguồn ghi nhận
    registerType?: number // Đối tượng đăng ký
}