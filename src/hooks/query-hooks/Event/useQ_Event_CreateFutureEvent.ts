import baseAxios from "@/api/config/baseAxios";

export interface ICreateFutureEventFormData {
  id: number;
  code: string;
  name: string;
  concurrencyStamp: string;
  isEnabled: boolean;
  note: string;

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
  proofPath: string;
}

export default async function useQ_Event_CreateFutureEvent(createFormData: ICreateFutureEventFormData) {
  const response = await baseAxios.post("Event/CreateFutureEvent", createFormData);

  return response;
}