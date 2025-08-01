'use client'

import { service_event } from "@/api/services/service_event";
import { MyActionIconDelete } from "aq-fe-framework/components";

export default function StudentAffairsOfficeActivityDeleteButton({ code, id }: { code: string; id: number }) {
    return <MyActionIconDelete contextData={code} onSubmit={async () => await service_event.delete(id)} />
}