import baseAxios from "../config/baseAxios";

import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks";

const CONTROLLLER = "/Exam"

export interface IExam_GetStudent extends IBaseEntity {
  user: IUser
  courseSection?: ICourseSection
  courseTimeCluster?: ICourseTimeClusters
  receiptType?: number
  receiptCode?: string
  receiptPrice?: string
  receiptLink?: string
  isCheck?: boolean
  note?: string
  exam?: IExam
}
interface IBody extends IBaseBody {
  courseSectionId?: number
  courseTimeCluster?: ICourseTimeClusters
}

export const service_exam = {
  ...createBaseApi<IExam[]>(CONTROLLLER, baseAxios),

  getStudent: (body: IBody) => {
    return baseAxios.post<MyApiResponse<IExam_GetStudent[]>>(`${CONTROLLLER}/GetStudent`, body)
  }
}