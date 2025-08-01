import baseAxios from "@/api/config/baseAxios"
import { IAcademicYear } from "@/interfaces/academicYear"
import { createBaseApi } from "aq-fe-framework/hooks"

const CONTROLLER = 'AcademicYear'

export const service_academicYear = {
    ...createBaseApi<IAcademicYear>(`${CONTROLLER}`, baseAxios),
}
