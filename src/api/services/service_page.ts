import { IPage } from "@/interfaces/page";
import { createBaseApi } from "aq-fe-framework/hooks";
import baseAxios from "../config/baseAxios";

const CONTROLLLER = "/Page"

export const service_page = {
  ...createBaseApi<IPage>(CONTROLLLER, baseAxios),
}