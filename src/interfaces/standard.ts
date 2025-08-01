import { IEvent } from "./event";

export interface IStandard extends IBaseEntity {
    minPoint: number;
    maxPoint: number;
    note: string;
    orderBy: number | null;
    events: IEvent[];
}
