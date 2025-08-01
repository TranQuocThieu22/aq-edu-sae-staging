'use client'
import { service_event } from "@/api/services/service_event";
import { Text } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyButtonCreate } from "aq-fe-framework/components";
import { useStore_Permission } from "aq-fe-framework/stores";

export default function ButtonApprove({ id, onApproveSuccess }: { id: number, onApproveSuccess?: () => void }) {
    const permissionStore = useStore_Permission()
    const form = useForm({
        initialValues: {
        },
    });

    return (
        <MyButtonCreate
            hidden={permissionStore.state.currentPermissionPage?.isUpdate === false}
            label="Duyệt"
            title="Thông báo"
            form={form}
            onSubmit={async () => {
                const response = await service_event.eventCompleted({
                    eventId: id,
                })
                onApproveSuccess?.();
                return response;
            }}  >
            <Text>
                Xác nhận duyệt dữ liệu?
            </Text>
        </MyButtonCreate>

    )
}

