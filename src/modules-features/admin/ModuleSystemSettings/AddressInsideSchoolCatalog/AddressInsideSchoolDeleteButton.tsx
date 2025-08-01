import { service_address } from "@/api/services/service_address";
import { MyActionIconDelete } from "aq-fe-framework/components";
export default function AddressInsideSchoolDeleteButton({ id, code }: { id: number, code: string }) {
    return (
        <MyActionIconDelete contextData={code} onSubmit={() => service_address.delete(id)} />
    );
}