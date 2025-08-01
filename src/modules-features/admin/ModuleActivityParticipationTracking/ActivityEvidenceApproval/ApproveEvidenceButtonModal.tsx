"use client"
import { MyButton } from "@/components/Buttons/Button/MyButton";
import { MyButtonModal } from "@/components/Buttons/ButtonModal/MyButtonModal";
import { Checkbox, Switch } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useDisclosure } from "@mantine/hooks";
import { MyTextArea } from "aq-fe-framework/components";

interface IProps {
    eventId: number;
    isApprove: boolean;
}

interface IFormValues {
    isApprove: boolean;
    feedback: string;
    sendEmail: boolean;
}

export default function ApproveEvidenceButtonModal({ eventId, isApprove }: IProps) {
    const [opened, { open, close }] = useDisclosure(false);

    const form = useForm<IFormValues>({
        initialValues: {
            isApprove,
            feedback: '',
            sendEmail: false
        },
        validate: {
        }
    });

    const handleApproveEvent = async (values: IFormValues) => {
        console.log('Xử lý duyệt hoạt động:', {
            eventId,
            ...values
        });
        close();
    };

    return (
        <MyButtonModal
            crudType="default"
            variant="transparent"
            label="Duyệt"
            title="Duyệt minh chứng hoạt động"
            color="blue"
            disclosure={[opened, { open, close, toggle: () => open() }]}
        >
            <form onSubmit={form.onSubmit(handleApproveEvent)}>
                <Switch
                    label="Duyệt"
                    checked={form.values.isApprove}
                    onChange={(event) => form.setFieldValue('isApprove', event.currentTarget.checked)}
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
