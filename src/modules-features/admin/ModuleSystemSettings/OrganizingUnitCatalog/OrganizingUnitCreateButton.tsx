import { service_department } from "@/api/services/service_department";
import MyTextInput from "@/components/Inputs/TextInput/MyTextInput";
import { IDepartment } from "@/interfaces/department";
import { Group } from '@mantine/core';
import { useForm } from "@mantine/form";
import { MyButtonCreate } from "aq-fe-framework/components";

export default function OrganizingUnitCreateButton() {
    const form = useForm<IDepartment>({
        initialValues: {
            code: "",
            name: "",
        },
        validate: {
            code: (value) => value ? null : 'Không được để trống',
            name: (value) => value ? null : 'Không được để trống',
        }
    });

    return (
        <Group>
            <MyButtonCreate
                title="Tạo mới đơn vị tổ chức"
                onSubmit={async (values) => await service_department.create({
                    isWorkingUnit: false,
                    ...values
                })}
                form={form}
            >
                <MyTextInput label="Mã đơn vị" {...form.getInputProps("code")} />
                <MyTextInput label="Tên đơn vị" {...form.getInputProps("name")} />
            </MyButtonCreate>
        </Group >
    );
}