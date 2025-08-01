import { service_academicYear } from "@/api/services/service_academicYear";
import { MyActionIconDelete } from "aq-fe-framework/components";

export default function AcademicYearDeleteButton({ code, id }: {code: string, id: number }) {
    return (
        <MyActionIconDelete contextData={code} onSubmit={() => service_academicYear.delete(id)} />
    );
}