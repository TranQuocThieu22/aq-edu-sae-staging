import { service_address } from "@/api/services/service_address";
import MyNumberInput from "@/components/Inputs/NumberInput/MyNumberInput";
import MyTextInput from "@/components/Inputs/TextInput/MyTextInput";
import { IAddress } from "@/interfaces/address";
import { Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyActionIconUpdate } from "aq-fe-framework/components";
import { useEffect } from "react";

export default function AddressInsideSchoolUpdateButton({ data }: { data: IAddress }) {
    const form = useForm<IAddress>({
        initialValues: data,
        validate: {
            code: (value) => value?.trim() ? null : 'Không được để trống',
            name: (value) => value?.trim() ? null : 'Không được để trống',
            capacity: (value) => value ? null : 'Không được để trống',
        }
    });

    useEffect(() => {
        form.setValues(data);
    }, [data])

    return (
        <Group>
            <MyActionIconUpdate
                title="Cập nhật địa điểm tổ chức trong trường"
                form={form}
                onSubmit={async (values) => await service_address.update({ ...values })}
            >
                <MyTextInput readOnly label="Mã địa điểm" {...form.getInputProps("code")} />
                <MyTextInput label="Tên địa điểm" {...form.getInputProps("name")} />
                <MyNumberInput label="Sức chứa" {...form.getInputProps("capacity")} min={0} />
            </MyActionIconUpdate>
        </Group>
    );
}