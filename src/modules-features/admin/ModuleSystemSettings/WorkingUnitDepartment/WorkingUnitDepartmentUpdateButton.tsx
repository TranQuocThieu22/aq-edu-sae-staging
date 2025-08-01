'use client'

import { service_department } from '@/api/services/service_department';
import MySelect from '@/components/Combobox/Select/MySelect';
import MyTextArea from '@/components/Inputs/TextArea/MyTextArea';
import { ENUM_DEPARTMENT_TYPE } from '@/constants/enum/global';
import { IDepartment } from '@/interfaces/department';
import { useForm } from '@mantine/form';
import { MyActionIconUpdate } from 'aq-fe-framework/components';
import { MyTextInput } from 'aq-fe-framework/core';
import { useEffect, useState } from 'react';


export default function WorkingUnitDepartmentUpdateButton({ values }: { values: IDepartment }) {

    const [fileData, setFileData] = useState<any[]>([]);

    const form = useForm<IDepartment>({
        initialValues: values,
        validate: {
            code: (value) => (value && !(/^\s*$/.test(value))) ? null : 'Không được để trống',
            name: (value) => (value && !(/^\s*$/.test(value))) ? null : 'Không được để trống',
            departmentType: (value) => value ? null : 'Không được để trống',
        }
    });


    const departmentTypeOptions = Object.entries(ENUM_DEPARTMENT_TYPE)
        .filter(([key, value]) => !isNaN(Number(value)))
        .map(([label, value]) => ({
            value: value.toString(),
            label: label
        }));

    useEffect(() => {
        if (values) {
            form.setValues({
                ...values
            });
        }
    }, [values]);


    return (
        <MyActionIconUpdate modalSize={"30%"} form={form} onSubmit={async (values) => {
            return await service_department.update(values);
        }}>
            <MyTextInput description="Không được chỉnh sửa mã đơn vị" readOnly label='Mã đơn vị' {...form.getInputProps("code")} />
            <MyTextArea withAsterisk label='Tên đơn vị' {...form.getInputProps("name")} />
            <MySelect
                withAsterisk
                label="Loại đơn vị"
                data={departmentTypeOptions}
                {...form.getInputProps("departmentType")}
                value={form.values.departmentType ? form.values.departmentType.toString() : undefined}
            />
        </MyActionIconUpdate>
    )
}