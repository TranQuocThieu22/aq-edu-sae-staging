"use client";

import { service_classActivityPlan } from '@/api/services/service_classActivityPlan';
import { IClassActivityPlan } from '@/interfaces/classActivityPlan';
import { Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyButtonCreate, MyDateInput } from 'aq-fe-framework/components';

export default function ConfigRegistrationUpdate({ data, disabled }: { data: IClassActivityPlan[], disabled: boolean }) {

  const selectedItem = (data && data.length > 0 && data.length === 1) ? data[0] : null;

  const form = useForm<IClassActivityPlan>({
    initialValues: {
      ...selectedItem,
      startRegistration: selectedItem?.startRegistration ? new Date(selectedItem.startRegistration) : undefined,
      endRegistration: selectedItem?.endRegistration ? new Date(selectedItem.endRegistration) : undefined,
    },
    validate: {
      startRegistration: (value) => {
        if (value && value < new Date()) {
          return 'Ngày bắt đầu đăng ký phải lớn hơn ngày hiện tại';
        }
        return null;
      },
      endRegistration: (value) => {
        if (value && value < new Date()) {
          return 'Ngày kết thúc đăng ký phải lớn hơn ngày hiện tại';
        }
        return null;
      },
    }
  });

  const handleSubmit = async (values: IClassActivityPlan) => {
    return service_classActivityPlan.update({
      ...selectedItem,
      startRegistration: form.values.startRegistration,
      endRegistration: form.values.endRegistration,
    });
  }

  return (
    <MyButtonCreate
      title="Khoảng thời gian đăng ký"
      label="Gán thời gian"
      form={form}
      disabled={disabled}
      onSubmit={handleSubmit}
    >
      <Group grow>
        <MyDateInput
          label="Ngày bắt đầu đăng ký"
          withAsterisk
          clearable={false}
          {...form.getInputProps('startRegistration')}
          error={form.errors.startRegistration}
          onChange={(value) => {
            if (value) {
              form.setFieldValue('startRegistration', new Date(value));
            }
          }}
        />
        <MyDateInput
          label="Ngày kết thúc đăng ký"
          clearable={false}
          {...form.getInputProps('endRegistration')}
          error={form.errors.endRegistration}
          onChange={(value) => {
            if (value) {
              form.setFieldValue('endRegistration', new Date(value));
            }
          }}
        />
      </Group>
    </MyButtonCreate >
  );
}