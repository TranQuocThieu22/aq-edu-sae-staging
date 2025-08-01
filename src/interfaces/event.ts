import { IBaseEntity } from "aq-fe-framework/interfaces";
import { IStandard } from "./standard";

export interface IEvent extends IBaseEntity {
    host?: number;
    hostName?: string;

    startDate?: string;
    endDate?: string;

    maxPoint?: number;
    minPoint?: number;

    standardId?: number;
    note?: string;
    isNoted?: boolean;

    address?: number;
    addressName?: string;

    quantity?: number;
    facultyId?: number;
    facultyName?: string;

    isRequired?: boolean;
    isCompleted?: boolean;

    registrationCount?: number;
    participationCount?: number;

    standardName?: string;
    standardCode?: string;

    completedBy?: number;
    completedName?: string;

    reviewedName?: string;
    reviewedBy?: number;

    approvalStatus?: number;   // Mới 
    source?: number;           // Mới 
    registerType?: number;     // Mới

    session?: number;
    isTemplate?: boolean;

    eventGroupId?: number;
    eventGroupName?: string;
    reviewdBy?: any
    proofPath?: string;
    isPointVerified?: boolean | null; // Mới

    standard?: IStandard;
}