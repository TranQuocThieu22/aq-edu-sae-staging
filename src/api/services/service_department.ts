import { IDepartment } from "@/interfaces/department"
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks"
import baseAxios from "../config/baseAxios"

const CONTROLLLER = "/Department"

export const service_department = {
  ...createBaseApi<IDepartment>(CONTROLLLER, baseAxios),

  getDepartmentOnly: () => {
    return baseAxios.get<MyApiResponse<IDepartment[]>>(`${CONTROLLLER}/DepartmentOnly`)
  },

  getWorkingUnit: () => {
    return baseAxios.get<MyApiResponse<IDepartment[]>>(`${CONTROLLLER}/GetWorkingUnit`)
  }

}
