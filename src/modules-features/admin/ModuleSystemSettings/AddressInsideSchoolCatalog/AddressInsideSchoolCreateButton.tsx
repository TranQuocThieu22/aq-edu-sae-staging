import { service_address } from "@/api/services/service_address";
import MyNumberInput from "@/components/Inputs/NumberInput/MyNumberInput";
import MyTextInput from "@/components/Inputs/TextInput/MyTextInput";
import { Group } from '@mantine/core';
import { useForm } from "@mantine/form";
import { MyButtonCreate } from "aq-fe-framework/components";
import { IAddressViewModel } from "./interfaces/IAddressViewModel";

export default function AddressInsideSchoolCreateButton() {
    const form = useForm<IAddressViewModel>({
        initialValues: {
            code: "",
            name: "",
            capacity: 0,
            isInsiteSchool: true,
            isEnabled: true,
        },
        validate: {
            code: (value) => value?.trim() ? null : 'Không được để trống',
            name: (value) => value?.trim() ? null : 'Không được để trống',
            capacity: (value) => value ? null : 'Không được để trống',
        }
    });

    return (
        <Group>
            <MyButtonCreate
                title="Tạo mới địa điểm tổ chức trong trường"
                onSubmit={async (values) => await service_address.create({
                    ...values
                })}
                form={form}
            >
                <MyTextInput label="Mã địa điểm" {...form.getInputProps("code")} />
                <MyTextInput label="Tên địa điểm" {...form.getInputProps("name")} />
                <MyNumberInput label="Sức chứa" {...form.getInputProps("capacity")} min={0} />
            </MyButtonCreate>
        </Group >
    );
}