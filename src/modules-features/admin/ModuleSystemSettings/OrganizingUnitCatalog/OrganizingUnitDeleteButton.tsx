import { service_department } from "@/api/services/service_department";
import { MyActionIconDelete } from "aq-fe-framework/components";

export default function F_mk8ewaafop_Delete({ id, code }: { id: number, code: string }) {
    return (
        <MyActionIconDelete contextData={code} onSubmit={() => service_department.delete(id)} />
    );
}