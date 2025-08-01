import { service_account } from '@/api/services/service_account';
import { service_studentsActivityParticipation } from '@/api/services/service_studentsActivityParticipation';
import MySelect from '@/components/Combobox/Select/MySelect';
import MyFlexRow from '@/components/Layouts/FlexRow/MyFlexRow';
import { IStudentEvent } from '@/interfaces/StudentEvent';
import { utils_notification_show } from '@/utils/notification';
import { Box, Button, Group, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconPlus } from '@tabler/icons-react';
import { useQueryClient } from '@tanstack/react-query';
import { useMyReactQuery } from 'aq-fe-framework/hooks';
import { useState } from 'react';

interface StudentsActivityParticipationCreateProps {
  eventId: number;
  onSuccess?: () => void;
  onError?: () => void;
}

export default function StudentsActivityParticipationButtonCreate({
  eventId,
  onSuccess,
  onError
}: StudentsActivityParticipationCreateProps) {
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const queryClient = useQueryClient();

  const studentsQuery = useMyReactQuery({
    queryKey: ["students", search],
    axiosFn: () => service_account.getStudentList({
      pageNumber: 1,
      pageSize: 100,
      name: search,
    })
  });

  const form = useForm({
    initialValues: {
      studentId: null as number | null,
      eventId: eventId,
      point: ''
    },
    validate: {
      studentId: (value) => value === null ? 'Vui lòng chọn sinh viên' : null,
      point: (value) => {
        if (!value) return 'Vui lòng nhập điểm';
        if (isNaN(Number(value))) return 'Điểm phải là số';
        return null;
      }
    },
  });

  const studentOptions = studentsQuery.data?.map(student => ({
    value: student.id?.toString() || '',
    label: `${student.code} - ${student.fullName}`
  })) || [];

  const handleSearchChange = (val: string) => {
    setSearch(val);
  };

  const handleSubmit = form.onSubmit(async (values) => {
    if (values.studentId === null) {
      return;
    }

    try {
      setIsLoading(true);

      const payload: Partial<IStudentEvent> = {
        studentId: values.studentId,
        eventId: eventId,
        point: Number(values.point)
      };

      await service_studentsActivityParticipation.create(payload);

      if (onSuccess) {
        onSuccess();
      }

      queryClient.invalidateQueries();
      utils_notification_show({ crudType: "create" });
      form.reset();
    } catch (error) {
      if (onError) onError();
      utils_notification_show({ crudType: "error", message: 'Không thể thêm sinh viên tham gia hoạt động' });
    } finally {
      setIsLoading(false);
    }
  });

  return (
    <Box>
      <form onSubmit={handleSubmit}>
        <MyFlexRow align="end">
          <MySelect
            label="Sinh viên"
            data={studentOptions || []}
            value={form.values.studentId?.toString() || null}
            onChange={(value) => form.setFieldValue('studentId', value ? parseInt(value) : null)}
            error={form.errors.studentId}
            searchable
            searchValue={search}
            onSearchChange={handleSearchChange}
          />

          <TextInput
            label="Điểm"
            placeholder="Nhập điểm"
            {...form.getInputProps('point')}
          />

          <Group>
            <Button
              type="submit"
              loading={isLoading}
              leftSection={<IconPlus />}
            >
              Thêm
            </Button>
          </Group>
        </MyFlexRow>
      </form>
    </Box>
  );
}
