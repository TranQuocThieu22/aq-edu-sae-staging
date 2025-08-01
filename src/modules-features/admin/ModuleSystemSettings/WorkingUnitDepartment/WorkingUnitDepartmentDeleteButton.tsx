'use client'

import { service_department } from "@/api/services/service_department";
import { MyActionIconDelete } from "aq-fe-framework/components";

export default function WorkingUnitDepartmentDeleteButton({ code, id }: { code: string, id: number }) {
    return <MyActionIconDelete contextData={code} onSubmit={async () =>
        await service_department.delete(id)
    } />
}