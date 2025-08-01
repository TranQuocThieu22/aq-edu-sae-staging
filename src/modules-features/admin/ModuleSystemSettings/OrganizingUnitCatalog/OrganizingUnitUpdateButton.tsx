import { service_department } from "@/api/services/service_department";
import { IDepartment } from "@/interfaces/department";
import { Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyActionIconUpdate } from "aq-fe-framework/components";
import { MyTextInput } from "aq-fe-framework/core";

export default function OrganizingUnitUpdateButton({ data }: { data: IDepartment }) {
    const form = useForm<IDepartment>({
        initialValues: data,
        validate: {
            code: (value) => value ? null : 'Không được để trống',
            name: (value) => value ? null : 'Không được để trống',
        }
    });

    return (
        <Group>
            <MyActionIconUpdate
                form={form}
                onSubmit={async (values) => await service_department.update(values)}
            >
                <MyTextInput description="Không được chỉnh sửa mã đơn vị" readOnly label="Mã đơn vị" {...form.getInputProps("code")} />
                <MyTextInput label="Tên đơn vị" {...form.getInputProps("name")} />
            </MyActionIconUpdate>
        </Group>
    );
}