"use client"
import { service_eventComplaint } from "@/api/services/service_eventComplaint";
import { MyButtonModal } from "@/components/Buttons/ButtonModal/MyButtonModal";
import MyHtmlWrapper from "@/components/Layouts/HtmlWrapper/MyHtmlWrapper";
import { utils_file_FileToAQDocumentType } from "@/utils/file";
import { Button, FileInput, Group, Text, Textarea } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { IconSend, IconX } from "@tabler/icons-react";
import { MyFlexColumn, MyNumberInput } from "aq-fe-framework/components";
import { IComplaintCreateViewModel } from "./Interfaces/IComplaintCreateViewModel";


interface IProps {
    evidence: any;
}

export default function ComplaintButton({ evidence }: IProps) {
    const [opened, { open, close }] = useDisclosure(false);

    const form = useForm<IComplaintCreateViewModel>({
        initialValues: {
            complaintpoint: undefined,
            description: '',
            fileDetail: {
                fileName: '',
                fileExtension: '',
                fileBase64String: ''
            }
        },
        validate: {
            complaintpoint: (value) => value !== null && value !== undefined ? null : 'Điểm không được để trống',
            description: (value) => value ? null : 'Nội dung khiếu nại không được để trống'
        }
    });

    const handleOpenModal = () => {
        form.reset();
        open();
    };

    const handleSubmitComplaint = async () => {
        const validation = form.validate();
        if (validation.hasErrors) {
            return;
        }

        try {
            const complaintData: IComplaintCreateViewModel = {
                eventCode: evidence.eventCode,
                description: form.values.description,
                studentId: evidence.studentId || 0,
                point: evidence.point,
                complaintpoint: form.values.complaintpoint,
            };

            if (form.values.fileDetail instanceof File) {
                complaintData.fileDetail = await utils_file_FileToAQDocumentType(form.values.fileDetail);
            }

            const response = await service_eventComplaint.create(complaintData);

            if (response.data.isSuccess) {
                notifications.show({
                    title: 'Gửi khiếu nại thành công',
                    message: 'Khiếu nại của bạn đã được gửi đi và đang chờ xử lý',
                    color: 'green'
                });
                close();
            } else {
                notifications.show({
                    title: 'Gửi khiếu nại thất bại',
                    message: response.data.message || 'Đã có lỗi xảy ra',
                    color: 'red'
                });
            }
        } catch (error) {
            console.error(error);
            notifications.show({
                title: 'Gửi khiếu nại thất bại',
                message: 'Đã có lỗi xảy ra khi gửi khiếu nại',
                color: 'red'
            });
        }
    };

    return (
        <MyButtonModal
            crudType="default"
            label="Khiếu nại"
            title="Khiếu nại"
            modalSize={"lg"}
            variant="outline"
            disclosure={[opened, { open: handleOpenModal, close, toggle: handleOpenModal }]}
        >
            <MyFlexColumn gap="sm">
                <MyHtmlWrapper html={evidence.eventName!} />
                <Text fw={500} c="red">Điểm đánh giá rèn luyện: {evidence.point}</Text>
            </MyFlexColumn>

            <MyFlexColumn gap="md">
                <MyNumberInput
                    label="Điểm cần khiếu nại"
                    placeholder="Nhập điểm mong muốn"
                    min={0}
                    max={evidence.maxPoint}
                    {...form.getInputProps('complaintpoint')}
                />

                <Textarea
                    label="Nhập khiếu nại"
                    placeholder="Nội dung khiếu nại"
                    minRows={5}
                    {...form.getInputProps('description')}
                />

                <FileInput
                    label="File minh chứng (Nếu có)"
                    placeholder="Chọn file"
                    accept="image/png,image/jpeg,application/pdf"
                    {...form.getInputProps('fileDetail')}
                />

                <Group justify="flex-end" mt="md">
                    {/* <Button color="red" onClick={close} variant="outline" leftSection={<IconX />}>
                        Đóng
                    </Button> */}
                    <Button 
                    w={"100%"}
                    color="blue" 
                    onClick={handleSubmitComplaint} 
                    leftSection={<IconSend />}
                    >
                        Gửi
                    </Button>
                </Group>
            </MyFlexColumn>
        </MyButtonModal>
    );
} 