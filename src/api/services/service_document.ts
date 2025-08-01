import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks"
import baseAxios from "../config/baseAxios"

const CONTROLLLER = "/Document"

export const service_document = {
  ...createBaseApi<IDocument>(CONTROLLLER, baseAxios),

  getByType: (documentType?: number) => {
    return baseAxios.get<MyApiResponse<IDocument[]>>(`${CONTROLLLER}/GetByType`, { params: { documentType } })
  },

  getByDocumentAttribute: (id?: number) => {
    return baseAxios.get<MyApiResponse<IDocument[]>>(`${CONTROLLLER}/GetByDocumentAttribute`, { params: { id } })
  },

}
