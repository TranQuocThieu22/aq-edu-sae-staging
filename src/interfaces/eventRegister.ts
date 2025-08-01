import { IBaseEntity } from "aq-fe-framework/interfaces"
import { IClass } from "./class"
import { IFaculty } from "./faculty"
import { IMajors } from "./majors"


export interface IEventRegister extends IBaseEntity {
    classes?: IClass[]
    eventId?: number
    falcuties?: IFaculty[]
    isEnabled?: boolean
    majors?: IMajors[]
    registerType?: number
    students?: []
}