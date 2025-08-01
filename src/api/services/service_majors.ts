import { IMajors } from "@/interfaces/majors";
import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks";
import baseAxios from "../config/baseAxios";

const CONTROLLLER = "/Majors"

interface IParams {
  searchText?: string
  pageSize?: number
  pageNumber?: number
}

export const service_majors = {
  ...createBaseApi<IMajors>(CONTROLLLER, baseAxios),

  findby: (params: IParams) => {
    return baseAxios.get<MyApiResponse<IMajors[]>>(`${CONTROLLLER}/Findby`, { params })
  }
}