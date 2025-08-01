'use client'
import { service_studentsActivityRegistration } from "@/api/services/service_studentsActivityRegistration";
import MyActionIconDelete from "@/components/ActionIcons/ActionIconCRUD/MyActionIconDelete";
import { IYouthUnionParticipationRegistrationData } from "./interfaces/IYouthUnionParticipationViewModel";


export default function YouthUnionButtonDeleteRegistration({ registration }: { registration: IYouthUnionParticipationRegistrationData }) {
    return <MyActionIconDelete
    deleteKey={registration?.studentName?.toString()} onSubmit={async() => {
       return await service_studentsActivityRegistration.delete(registration.id!)
    }} />
}