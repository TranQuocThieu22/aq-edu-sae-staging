import { service_account } from '@/api/services/service_account';
import { service_studentsActivityRegistration } from '@/api/services/service_studentsActivityRegistration';
import { MyButtonModal } from '@/components/Buttons/ButtonModal/MyButtonModal';
import { IEvent } from '@/interfaces/event';
import { Button, Group, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { useQueryClient } from '@tanstack/react-query';
import { useMyReactQuery } from 'aq-fe-framework/hooks';
import { useMemo, useState } from 'react';

export default function RegisterActivityButton({ data }: { data: IEvent }) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const disclosure = useDisclosure(false);
    const queryClient = useQueryClient();

    const currentUserQuery = useMyReactQuery({
        queryKey: ["Q_StudentInfo"],
        axiosFn: () => service_account.getCurrentUser()
    }); 

    const currentUser = useMemo(() => {
        return currentUserQuery.data || {};
    }, [currentUserQuery.data]);

    const handleSubmit = async () => {
        if (isSubmitting) return;
        setIsSubmitting(true);
        try {
            await service_studentsActivityRegistration.create({
                studentId: currentUser.id,
                eventId: data.id,
                name: data.name,
                code: data.code,
                isEnabled: false,
                point: data.maxPoint,
            });
            close();
            queryClient.invalidateQueries({
                queryKey: ["Q_StudentsActivityRegistration_GetByStudent"],
            });
            notifications.show({
                message: "Thêm hoạt động thành công",
                color: "green",
            });
        } catch (err) {
            notifications.show({
                message: `Đăng ký thất bại: ${err}`,
                color: "red",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <MyButtonModal
            disclosure={disclosure}
            crudType="create"
            objectName="hoạt động"
            title="Thông báo"
            label="Đăng ký"
        >
            <Text size="sm">Đăng ký hoạt động ngoại khóa:</Text>
            <Text size="sm">{data.code} - {data.standardName}</Text>
            <Group>
                <Text size="sm">Điểm tối đa:</Text>
                <Text c="red" size="sm">{data.maxPoint}</Text>
            </Group>
            <Group mt="md" justify="end">
                <Button color="green" onClick={handleSubmit} loading={isSubmitting}>
                    Có
                </Button>
                <Button variant="default" onClick={disclosure[1].close}>
                    Không
                </Button>
            </Group>
        </MyButtonModal>
    );
}
