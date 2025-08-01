import baseAxios from "@/api/config/baseAxios";

export interface IUpdateEventFormData {
    id: number;
    code: string;
    name: string;
    concurrencyStamp: string;
    proofPath: string;
    note: string;

    quantity: number; // SLSV dự kiến
    minPoint: number; // Điểm trừ
    maxPoint: number; // Điểm tối đa

    isEnabled: boolean;  
    isTemplate: boolean;
    isCompleted: boolean;
    isRequired: boolean;
    isNoted: boolean;
  
    startDate: Date;
    endDate: Date;
  
    facultyId?: number;
    standardId?: number;
    eventGroupId?: number;
    host?: number;
    reviewdBy?: number;
    completedBy?: number;
    parentEventId?: number;
    session?: number;
    futurePlanId?: number;
  }

export default async function useQ_Event_Update(updateFormData: IUpdateEventFormData) {
    const response = await baseAxios.post("Event/Update", updateFormData);
    
    return response;
}