"use client"
import { service_eventGroup } from "@/api/services/service_eventGroup";
import MyTextInput from "@/components/Inputs/TextInput/MyTextInput";
import { IEventGroup } from "@/interfaces/eventGroup";
import { Checkbox } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyButtonCreate } from "aq-fe-framework/components";

export default function EventGroupCreateButton() {
  const form = useForm<IEventGroup>({
    initialValues: {
      code: "",
      name: "",
      isDefault: false,
      eventNumber: 0,
    },
    validate: {
      code: (value) => (value ? null : "Vui lòng nhập mã nhóm hoạt động"),
      name: (value) => (value ? null : "Vui lòng nhập tên nhóm hoạt động"),
    },
  });

  return (
    <MyButtonCreate
      form={form}
      onSubmit={(values) => service_eventGroup.create(values)}
      title="Thêm nhóm hoạt động"
    >
      <MyTextInput
        label="Mã nhóm hoạt động"
        placeholder="Nhập mã nhóm hoạt động"
        {...form.getInputProps("code")}
      />
      <MyTextInput
        label="Tên nhóm hoạt động"
        placeholder="Nhập tên nhóm hoạt động"
        {...form.getInputProps("name")}
      />
      <Checkbox
        label="Đặt làm mặc định"
        mt="md"
        {...form.getInputProps("isDefault", { type: "checkbox" })}
      />
    </MyButtonCreate>
  );
}
