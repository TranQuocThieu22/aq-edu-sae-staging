import { createBaseApi, MyApiResponse } from "aq-fe-framework/hooks";
import baseAxios from "../config/baseAxios";

const CONTROLLLER = "/DocumentAttribute"

interface IDocumentAttribute {
    documentType?: number;
    id?: number;
    code?: string;
    name?: string;
    concurrencyStamp?: string;
    isEnabled?: boolean;
}

interface IParams {
    documentType?: number;
    id?: number;
}

export const service_documentAttribute = {
  ...createBaseApi<IDocumentAttribute>(CONTROLLLER, baseAxios),

  getByType: (params?: IParams) => {
    return baseAxios.get<MyApiResponse<IDocumentAttribute[]>>(`${CONTROLLLER}/GetByType`, { params })
  },

  getByDocumentAttribute: (params?: IParams) => {
    return baseAxios.get<MyApiResponse<IDocumentAttribute[]>>(`${CONTROLLLER}/GetByDocumentAttribute`, { params })
  },

}
