import { service_address } from "@/api/services/service_address";
import MyNumberInput from "@/components/Inputs/NumberInput/MyNumberInput";
import MyTextInput from "@/components/Inputs/TextInput/MyTextInput";
import { IAddress } from "@/interfaces/address";
import { Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyActionIconUpdate } from "aq-fe-framework/components";
import { useEffect } from "react";

export default function AddressOutsideSchoolUpdateButton({ data }: { data: IAddress }) {
    const form = useForm<IAddress>({
        initialValues: data,
        validate: {
            code: (value) => value?.trim() ? null : 'Không được để trống',
            name: (value) => value?.trim() ? null : 'Không được để trống',
            capacity: (value) => (value !== undefined && value >= 0) ? null : 'Không rỗng và không được âm',
        }
    });
    useEffect(() => {
        form.setValues(data);
    }, [data])
    return (
        <Group>
            <MyActionIconUpdate
                form={form}
                onSubmit={async (values) => await service_address.update({ ...values })}
            >
                <MyTextInput readOnly label="Mã đơn vị" {...form.getInputProps("code")} />
                <MyTextInput label="Tên đơn vị" {...form.getInputProps("name")} />
                <MyNumberInput min={0} max={1000000000} thousandSeparator label="Sức chứa" {...form.getInputProps("capacity")} />
            </MyActionIconUpdate>
        </Group>
    );
}