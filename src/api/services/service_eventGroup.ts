import { IEventGroup } from "@/interfaces/eventGroup";
import { createBaseApi } from "aq-fe-framework/hooks";
import baseAxios from "../config/baseAxios";

const CONTROLLLER = "/EventGroup"

export const service_eventGroup = {
  ...createBaseApi<IEventGroup>(CONTROLLLER, baseAxios),
}