import { service_academicYear } from "@/api/services/service_academicYear";
import MySelect from "@/components/Combobox/Select/MySelect";
import MyNumberInput from "@/components/Inputs/NumberInput/MyNumberInput";
import { IAcademicYear } from "@/interfaces/academicYear";
import { Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyActionIconUpdate } from "aq-fe-framework/components";
import IAcademicYearViewModel from "./interfaces/IAcademicYearViewModel";

export default function AcademicYearUpdateButton({ data }: { data: IAcademicYear }) {
    const form = useForm<IAcademicYearViewModel>({
        initialValues: {
            id: data.id || 0,
            code: data.code || '',
            name: data.name || '',
            numberOfSemester: data.numberOfSemester || 0
        },
        validate: {
            code: (value) => value ? null : 'Không được để trống',
            name: (value) => value ? null : 'Không được để trống',
            numberOfSemester: (value) => value ? null : 'Không được để trống',
        }
    });


    return (
        <Group>
            <MyActionIconUpdate
                title="Cập nhật năm học học kỳ"
                form={form}
                onSubmit={async (values) => service_academicYear.update(values)}
            >
                <MyNumberInput min={0} label="Mã năm học - học kỳ" {...form.getInputProps("code")} />
                <MyNumberInput min={0} label="Năm học" {...form.getInputProps("name")} />
                <MySelect data={[{ value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' }]} label="Số học kỳ trong năm" {...form.getInputProps("numberOfSemester")} value={String(form.values.numberOfSemester)} />
            </MyActionIconUpdate>
        </Group>
    );
}