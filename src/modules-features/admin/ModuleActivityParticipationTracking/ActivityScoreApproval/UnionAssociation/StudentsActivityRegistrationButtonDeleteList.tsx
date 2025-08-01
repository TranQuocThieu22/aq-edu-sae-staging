'use client'
import { service_studentsActivityRegistration } from "@/api/services/service_studentsActivityRegistration";
import { MyActionIconDelete } from "aq-fe-framework/components";

export default function StudentsActivityRegistrationButtonDeleteList({ id, name }: { id: number, name: string }) {
    return <MyActionIconDelete contextData={name} onSubmit={async () => await service_studentsActivityRegistration.delete(id)}></MyActionIconDelete>
}