export interface IAddress extends IBaseEntity {
    location?: string;
    isInsiteSchool?: boolean;
    capacity?: number;
    testCapacity?: number;
    block?: string;
    roomTypeId?: number;
    branchId?: number;
    roomType?: string;
    branch?: string;
    modifiedWhen?: string;
    modifiedBy?: number;
    modifiedFullName?: string;
}