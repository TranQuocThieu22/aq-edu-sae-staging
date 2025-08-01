'use client'
import { service_studentsActivityParticipation } from "@/api/services/service_studentsActivityParticipation";
import { MyActionIconDelete } from "aq-fe-framework/components";

export default function MandatoryActivitiesButtonDelete({ id, name }: { id: number, name: string }) {
    return <MyActionIconDelete
        contextData={name} onSubmit={async () => {
            return await service_studentsActivityParticipation.delete(id)
        }} />
}