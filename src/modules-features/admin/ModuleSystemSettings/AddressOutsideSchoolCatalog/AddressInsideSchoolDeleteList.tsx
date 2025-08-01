'use client'
import { service_address } from "@/api/services/service_address";
import { MyButtonDeleteList } from "aq-fe-framework/components";

export default function AddressInsideSchoolDeleteList({ values }: { values: any }) {
    return <MyButtonDeleteList
        modalSize={'xl'}
        disabled={values.length === 0}
        contextData={values.map((data: any) => `Hoạt động ${data.code}`).join(", ")}
        onSubmit={() => service_address.deleteList(values)}
    />
}