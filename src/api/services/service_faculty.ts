import { IFaculty } from "@/interfaces/faculty";
import { createBaseApi } from "aq-fe-framework/hooks";
import baseAxios from "../config/baseAxios";

const CONTROLLLER = "/Faculty"

export const service_faculty = {
  ...createBaseApi<IFaculty>(CONTROLLLER, baseAxios),
}