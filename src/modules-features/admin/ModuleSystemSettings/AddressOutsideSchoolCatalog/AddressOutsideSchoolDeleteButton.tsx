import { service_address } from "@/api/services/service_address";
import { MyActionIconDelete } from "aq-fe-framework/components";
export default function AddressOutsideSchoolDeleteButton({ id, code }: { id: number, code: string }) {
    return (
        <MyActionIconDelete contextData={code} onSubmit={async () => await service_address.delete(id)} />
    );
}