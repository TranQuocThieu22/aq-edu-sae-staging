"use client"
import { service_event } from "@/api/services/service_event";
import { MyButton } from "@/components/Buttons/Button/MyButton";
import { MyButtonModal } from "@/components/Buttons/ButtonModal/MyButtonModal";
import { Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";

interface F_8zyxe8t6gn_ApproveProps {
  eventId: number;
  onApproveSuccess?: () => void;
}

export default function ButtonApprove({ eventId, onApproveSuccess }: F_8zyxe8t6gn_ApproveProps) {
  const [opened, { open, close }] = useDisclosure(false);
   const permissionStore = useStore_Permission()

  return (
    <MyButtonModal
      hidden={permissionStore.state.currentPermissionPage?.isUpdate === false}
      crudType="default"
      label="Duyệt"
      title="Xác nhận duyệt"
      disclosure={[opened, { open, close, toggle: () => open() }]}
    >
      <Text mb="md">Xác nhận duyệt dữ liệu?</Text>
      <MyButton crudType="create" onClick={async () => {
        try {
          await service_event.eventCompleted({ eventId: eventId });
          close();
          onApproveSuccess?.();
        } catch (error) {
          console.error(error);
        }
      }}>
        Xác nhận
      </MyButton>
    </MyButtonModal>
  );
}
