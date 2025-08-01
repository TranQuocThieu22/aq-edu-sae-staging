interface ICourseRegistration extends IBaseEntity {
    userId?: number;
    courseTimeClusterId?: number;
    courseSectionId?: number;
    receiptType?: number;
    receiptCode?: string;
    receiptPrice?: string;
    receiptLink?: string;
    receiptNote?: string;
    note?: string;
    isCheck?: boolean;
}