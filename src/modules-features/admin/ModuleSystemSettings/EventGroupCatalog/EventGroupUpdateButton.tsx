"use client"
import { service_eventGroup } from "@/api/services/service_eventGroup";
import { IEventGroup } from "@/interfaces/eventGroup";
import { Checkbox } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyActionIconUpdate } from "aq-fe-framework/components";
import { MyTextInput } from "aq-fe-framework/core";
import { useEffect } from "react";

interface IProps {
  eventGroup: IEventGroup;
  refetch: () => void;
}

export default function EventGroupUpdateButton({ eventGroup, refetch }: IProps) {
  const form = useForm<IEventGroup>({
    initialValues: eventGroup,
    validate: {
      code: (value) => (value ? null : "Vui lòng nhập mã nhóm hoạt động"),
      name: (value) => (value ? null : "Vui lòng nhập tên nhóm hoạt động"),
    },
  });

  useEffect(() => {
    form.setValues(eventGroup);
  }, [eventGroup]);

  return (
    <MyActionIconUpdate
      form={form}
      onSubmit={async (values) => await service_eventGroup.update(values)}
      title="Cập nhật nhóm hoạt động"
    >
      <MyTextInput
        readOnly
        description="Mã nhóm hoạt động không thể thay đổi"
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
    </MyActionIconUpdate>
  );
}
