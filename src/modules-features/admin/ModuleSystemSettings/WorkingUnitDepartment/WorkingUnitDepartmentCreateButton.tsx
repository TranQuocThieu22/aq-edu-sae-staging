'use client'
import { service_department } from '@/api/services/service_department';
import MySelect from '@/components/Combobox/Select/MySelect';
import MyTextArea from '@/components/Inputs/TextArea/MyTextArea';
import { ENUM_DEPARTMENT_TYPE } from '@/constants/enum/global';
import { useForm } from '@mantine/form';
import { MyButtonCreate } from 'aq-fe-framework/components';
import { MyTextInput } from 'aq-fe-framework/core';
import IWorkingUnitDepartmentViewModel from './interfaces/IWorkingUnitDepartmentViewModel';

export default function WorkingUnitDepartmentCreateButton() {
    const form = useForm<IWorkingUnitDepartmentViewModel>({
        initialValues: {
            code: "",
            departmentType: 0,
            isWorkingUnit: true,
            name: ""
        },
        validate: {
            code: (value) => (value && !(/^\s*$/.test(value))) ? null : 'Không được để trống',
            name: (value) => (value && !(/^\s*$/.test(value))) ? null : 'Không được để trống',
            departmentType: (value) => value !== null && value !== undefined ? null : 'Không được để trống',
        }
    });

    const departmentTypeOptions = Object.entries(ENUM_DEPARTMENT_TYPE)
        .filter(([key, value]) => !isNaN(Number(value))) // lọc chiều string => number
        .map(([label, value]) => ({
            value: value.toString(), // Mantine Select dùng string cho value
            label: label
        }));


    return (
        <MyButtonCreate modalSize={"30%"} form={form} onSubmit={async (values) => {
            return await service_department.create(values);
        }} objectName='Danh mục đơn vị công nhận điểm'>
            <MyTextInput withAsterisk label='Mã đơn vị' {...form.getInputProps("code")} />
            <MyTextArea withAsterisk label='Tên đơn vị' {...form.getInputProps("name")} />
            <MySelect
                withAsterisk
                label='Loại đơn vị'
                data={departmentTypeOptions}
                {...form.getInputProps("departmentType")}
            />

        </MyButtonCreate>
    )
}
