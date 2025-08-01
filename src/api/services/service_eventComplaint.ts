import { IEventComplaint } from "@/interfaces/eventComplaint";
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks";
import baseAxios from "../config/baseAxios";

const CONTROLLLER = "/EventComplaint"


interface IParams {
  facultyId?: number
  status?: number
}

export const service_eventComplaint = {
  ...createBaseApi<IEventComplaint>(CONTROLLLER, baseAxios),

  getEventComplaint: (params?: IParams) => {
    return baseAxios.get<MyApiResponse<IEventComplaint[]>>(`${CONTROLLLER}/GetEventComplaint`, { params })
  },

  getStudentEventComplaint: (params?: IParams) => {
    return baseAxios.get<MyApiResponse<IEventComplaint[]>>(`${CONTROLLLER}/StudentEventComplaint`, { params })
  },

  complaintProcess: (body: IEventComplaint) => {
    return baseAxios.post<MyApiResponse<void>>(`${CONTROLLLER}/ComplaintProcess`, body)
  }
}
