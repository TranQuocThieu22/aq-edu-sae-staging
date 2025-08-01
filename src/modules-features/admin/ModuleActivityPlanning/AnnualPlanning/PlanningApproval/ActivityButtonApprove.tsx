"use client"
import { service_event } from "@/api/services/service_event";
import { MyButton } from "@/components/Buttons/Button/MyButton";
import { MyButtonModal } from "@/components/Buttons/ButtonModal/MyButtonModal";
import { Checkbox } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useDisclosure } from "@mantine/hooks";
import { MyTextArea } from "aq-fe-framework/components";
import { MySelect } from "aq-fe-framework/core";
import { useEffect } from "react";

export interface IPlanningApproval {
    status: number
    feedback: string;
    sendEmail: boolean;
}

interface IProps {
    eventId: number;
    value: any

}

export default function ActivityButtonApprove({ eventId, value }: IProps) {
    const [opened, { open, close }] = useDisclosure(false);
    const form = useForm<IPlanningApproval>({
        initialValues: {
            status: 0,
            feedback: '',
            sendEmail: false
        },
        validate: {
        }
    });

    const handleApproveEvent = (values: IPlanningApproval) => {
        console.log('Xử lý duyệt hoạt động:', {
            eventId,
            ...values
        });
        close()
        return service_event.UpdateExternalFuturePlan(eventId, form.values.status)
    };
    useEffect(() => {
        if (!value)
            form.initialize(value)
    }, [value])

    return (
        <MyButtonModal

            crudType="default"
            variant="outline"
            label="Duyệt"
            title="Duyệt hoạt động đăng ký tổ chức"
            disclosure={[opened, { open, close, toggle: () => open() }]}
        >
            <form onSubmit={form.onSubmit(handleApproveEvent)}>
                <MySelect
                    label="Trạng thái duyệt"
                    data={[
                        { value: "1", label: "Chờ duyệt" },
                        { value: "2", label: "Yêu cầu điều chỉnh " },
                        { value: "3", label: "Duyệt" },
                        { value: "4", label: "Không duyệt" }
                    ]}
                    {...form.getInputProps('status')}
                    value={form.values.status.toString()}
                    onChange={val => form.setFieldValue("status", Number(val))}
                    mb="md"
                />
                <MyTextArea
                    label="Nội dung phản hồi"
                    {...form.getInputProps('feedback')}
                    mb="md"
                />
                <Checkbox
                    label="Gửi mail thông báo"
                    checked={form.values.sendEmail}
                    onChange={(event) => form.setFieldValue('sendEmail', event.currentTarget.checked)}
                    mb="md"
                />
                <MyButton fullWidth type="submit" crudType="create">
                    Lưu
                </MyButton>
            </form>
        </MyButtonModal>
    );
}
