import { IEvent } from "@/interfaces/event";
import { IEventFile } from "@/interfaces/eventFile";
import { IEventRegister } from "@/interfaces/eventRegister";
import { IStandard } from "@/interfaces/standard";
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks";
import baseAxios from "../config/baseAxios";

const CONTROLLLER = "/Event"

export interface IEventCreate {
  code?: string;
  eventGroupId?: number; // Nhóm hoạt động
  facultyId?: number; // Khoa
  futurePlanId?: number; // Kế hoạch tương lai
  isTemplate?: boolean;
  maxPoint?: number;
  minPoint?: number;
  quantity?: number; // Số lượng sinh viên dự kiến
  host?: number; // Đơn vị tổ chức
  session?: number; // Buổi
  name?: string; // Nội dung hoạt động
  address?: number; // Địa điểm tổ chức
  completedBy?: number; // Đơn vị công nhận
  reviewdBy?: number; // Đơn vị ghi nhận
  standardId?: number; // Điều
  endDate?: Date; // Ngày kết thúc
  startDate?: Date; // Ngày bắt đầu
}

interface IBodyOnPlan extends IBaseBody {
  standardId?: number,
  host?: number,
  facultyId?: number,
  activityPlanId?: number,
  startDate?: string,
  endDate?: string,
  isOrganization: boolean,
  pageNumber?: number,
  pageSize?: number
}

interface IParams {
  standardId?: number
  searchText?: string
  pageSize?: number
  pageNumber?: number
}

interface IBodyGetFile {
  filePath: string;
}

interface IParamsEventCompleted {
  eventId: number;
}

export interface IBodyImportParticipate {
  studentCode: string,
  point: number
}

interface IParamsImportParticipate {
  eventId: number;
}

interface IBodyEventAddFile {
  fileData: any[];
}

interface IParamsEventAddFile {
  eventId: number;
}

export interface IBodyEventRegister {
  id?: number,
  code?: string,
  name?: string,
  concurrencyStamp?: string,
  isEnabled?: boolean,
  modifiedWhen?: string
  modifiedBy?: number,
  eventId?: number,
  registerType?: number,
  facultyIds?: number[],
  majorIds?: number[],
  classIds?: number[],
  studentIds?: number[]
}

export interface IBodyDeleteEventRegister {
  eventId?: number,
  facultyIds?: number[],
  majorsIds?: number[],
  classIds?: number[],
  studentIds?: number[]
}

export const service_event = {
  ...createBaseApi<IEvent>(CONTROLLLER, baseAxios),

  createFutureEvent: (body: IEventCreate) => {
    return baseAxios.post<MyApiResponse<IEvent>>(`${CONTROLLLER}/CreateFutureEvent`, body)
  },

  createEventRequired: (body: IEvent) => {
    return baseAxios.post<MyApiResponse<IEvent[]>>(`${CONTROLLLER}/CreateEventRequired`, body)
  },

  getEventOnPlan: (body: IBodyOnPlan) => {
    return baseAxios.post<MyApiResponse<IEvent[]>>(`${CONTROLLLER}/EventOnPlan`, body)
  },

  getEventRequired: (params: IParams) => {
    return baseAxios.get<MyApiResponse<IEvent[]>>(`${CONTROLLLER}/EventRequired`, { params: params })
  },

  getFile: (body: IBodyGetFile) => {
    return baseAxios.get<MyApiResponse<IEventFile>>(`${CONTROLLLER}/GetFile`, { params: body })
  },

  getStudentRegis: (params?: IParams) => {
    return baseAxios.get<MyApiResponse<IStandard[]>>(`${CONTROLLLER}/StudentRegis`, { params: params })
  },

  eventCompleted: (params: IParamsEventCompleted) => {
    return baseAxios.post<MyApiResponse<IEvent>>(`${CONTROLLLER}/EventCompleted`, null, { params: params })
  },

  importParticipate: (params: IParamsImportParticipate, body: IBodyImportParticipate[]) => {
    return baseAxios.post<MyApiResponse<IEvent>>(`${CONTROLLLER}/ImportParticipate`, body, { params: params })
  },

  eventAddFile: (params: IParamsEventAddFile, body: IBodyEventAddFile) => {
    return baseAxios.post<MyApiResponse<IEvent>>(`${CONTROLLLER}/EventAddFile`, body, { params: params })
  },
  GetNotApprovedEventOnPlan: (body: IBodyOnPlan) => {
    return baseAxios.post<MyApiResponse<IEvent[]>>(`${CONTROLLLER}/GetNotApprovedEventOnPlan`, body)
  },
  getEventRegisterByEventId: (params: { eventId: number }) => {
    return baseAxios.post<MyApiResponse<IEventRegister>>(`${CONTROLLLER}/GetEventRegisterByEventId`, null, { params: params })
  },
  createEventRegister: (body: IBodyEventRegister) => {
    return baseAxios.post<MyApiResponse<IEventRegister>>(`${CONTROLLLER}/CreateEventRegister`, body)
  },
  deleteListEventRegisters: (body: IBodyDeleteEventRegister) => {
    return baseAxios.post<MyApiResponse<IEventRegister>>(`${CONTROLLLER}/DeleteListEventRegisters`, body)
  },
  UpdateExternalFuturePlan: (eventId?: number, status?: number) => {
    return baseAxios.post<MyApiResponse<IEventRegister>>(`${CONTROLLLER}/UpdateExternalFuturePlan?eventId=${eventId}&status=${status}
`)
  },
}