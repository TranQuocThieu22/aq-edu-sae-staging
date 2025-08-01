"use client";
import { service_academicYear } from "@/api/services/service_academicYear";
import MySelect from "@/components/Combobox/Select/MySelect";
import { useForm } from "@mantine/form";
import { useDisclosure } from "@mantine/hooks";
import { MyButtonCreate, MyButtonModal, MyNumberInput } from "aq-fe-framework/components";
import IAcademicYearViewModel from "./interfaces/IAcademicYearViewModel";

export default function AcademicYearCreateButton() {
    const dis = useDisclosure()
    const form = useForm<IAcademicYearViewModel>({
        mode: 'uncontrolled',
        initialValues: {
            code: '',
            name: '',
            numberOfSemester: 0,
        }, validate: {
            code: (value) => value ? null : 'Không được bỏ trống',
            name: (value) => value ? null : 'Không được bỏ trống',
            numberOfSemester: (value) => value ? null : 'Không được bỏ trống',
        },
        transformValues: (values) => ({
            code: String(values.code),
            name: String(values.name),
            numberOfSemester: Number(values.numberOfSemester),
        }),
    });

    return (
        <MyButtonModal disclosure={dis} crudType="create" label="Thêm" title="12.1 Danh mục năm học - học kỳ (Thêm mới)">
            <MyNumberInput min={0} label="Mã năm học - học kỳ" {...form.getInputProps("code")} />
            <MyNumberInput min={0} label="Năm học" {...form.getInputProps("name")} />
            <MySelect label="Số học kỳ trong năm" data={[{ value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' }]} {...form.getInputProps("numberOfSemester")} />
            <MyButtonCreate onSubmit={async () => {
                const response = await service_academicYear.create(form.getTransformedValues())
                dis[1].close();
                return response;
            }} form={form} title={`Xác nhận thêm năm học - học kì với mã ${form.getTransformedValues().code} ?`} />
        </MyButtonModal>
    );
}