'use client';
import { service_address } from "@/api/services/service_address";
import MyNumberInput from "@/components/Inputs/NumberInput/MyNumberInput";
import MyTextInput from "@/components/Inputs/TextInput/MyTextInput";
import { Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyButtonCreate } from "aq-fe-framework/components";
import { useEffect, useState } from "react";
import { IAddressViewModel } from "./interfaces/IAddressViewModel";


export default function AddressOutsideSchoolCreateButton() {
    const [fileData, setFileData] = useState<any[]>([]);

    const form = useForm<IAddressViewModel>({
        initialValues: {
            code: "",
            name: "",
            capacity: undefined,
        },
        validate: {
            code: (value) => value.trim() ? null : 'Không được để trống',
            name: (value) => value.trim() ? null : 'Không được để trống',
            capacity: (value) => (value !== undefined && value >= 0) ? null : 'Không rỗng và không được âm',
        }
    });

    const form_multiple = useForm<any>({
        initialValues: {
            importedData: []
        },
    });

    useEffect(() => {
        form_multiple.setValues({ importedData: fileData });
    }, [fileData]);

    return (
        <Group>
            <MyButtonCreate
                title="Tạo mới địa điểm tổ chức ngoài trường"
                onSubmit={async (values) => await service_address.create({
                    isInsiteSchool: false,
                    ...values
                })}
                form={form}
            >
                <MyTextInput label="Mã địa điểm" {...form.getInputProps("code")} />
                <MyTextInput label="Tên địa điểm" {...form.getInputProps("name")} />
                <MyNumberInput min={0} max={1000000000} thousandSeparator label="Sức chứa" {...form.getInputProps("capacity")} />
            </MyButtonCreate>
        </Group >
    );
}
