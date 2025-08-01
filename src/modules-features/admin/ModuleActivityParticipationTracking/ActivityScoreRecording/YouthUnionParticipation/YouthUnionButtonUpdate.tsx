"use client"
import { service_account } from '@/api/services/service_account';
import { service_studentsActivityParticipation } from '@/api/services/service_studentsActivityParticipation';
import { MyActionIconModal } from '@/components/ActionIcons/ActionIconModal/MyActionIconModal';
import { MyButton } from '@/components/Buttons/Button/MyButton';
import MyCenterFull from '@/components/CenterFull/MyCenterFull';
import MyCheckbox from '@/components/Checkbox/MyCheckbox';
import MySelect from '@/components/Combobox/Select/MySelect';
import { MyDataTable } from '@/components/DataDisplay/DataTable/MyDataTable';
import MyNumberInput from '@/components/Inputs/NumberInput/MyNumberInput';
import useM_StudentsActivityParticipation_Create from '@/hooks/mutation-hooks/StudentsActivityParticipation/useM_StudentsActivityParticipation_Create';
import { IEvent } from '@/interfaces/event';
import { IStudentEvent } from '@/interfaces/StudentEvent';
import { Flex, Grid, Group, Text } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { IconPlus, IconUserPlus } from '@tabler/icons-react';
import { useMyReactQuery } from 'aq-fe-framework/hooks';
import { useStore_Permission } from 'aq-fe-framework/stores';
import { MRT_ColumnDef } from 'mantine-react-table';
import { useEffect, useMemo, useState } from 'react';
import YouthUnionButtonDelete from './YouthUnionButtonDelete';

type IconType = "number" | "icon";

export default function YouthUnionButtonUpdate({ eventValue, iconType = "number" }: { eventValue: IEvent, iconType?: IconType }) {
    const [fileData, setFileData] = useState<any[]>([]);
    const disc = useDisclosure();
    const permissionStore = useStore_Permission()
    const studentEventQuery = useMyReactQuery({
        queryKey: ["YouthUnionButtonUpdate", eventValue.id],
        axiosFn: () => service_studentsActivityParticipation.getBy(
            `?eventid=${eventValue.id}`
        ),
        options: {
            enabled: disc[0],
        },
    });


    const studentQuery = useMyReactQuery({
        queryKey: ["students", eventValue.id],
        axiosFn: () => service_account.getStudentList({
            pageNumber: 1,
            pageSize: 100,
        }),
        options: {
            enabled: disc[0],
        }
    })

    const mutation = useM_StudentsActivityParticipation_Create();

    const form = useForm<IStudentEvent>({
        initialValues: {
            studentId: 0,
            eventId: 0,
            point: 0,
            id: 0,
            isRegistration: false,
            isEnabled: false,
            event: null as unknown as IEvent
        },
        validate: {
            studentId: (value) => value ? null : 'Không được để trống',
            point: (value) => value ? null : 'Không được để trống',
        }
    })

    const form_multiple = useForm<any>({
        initialValues: {
            importedData: []
        },
    })

    useEffect(() => { form_multiple.setValues({ importedData: fileData }) }, [fileData])

    const handleSubmit = async () => {
        try {
            const validationResult = form.validate()
            if (validationResult.hasErrors) return;

            mutation.mutate({
                StudentId: form.values.studentId ?? 0,
                EventId: eventValue.id ?? 0,
                Point: (form.values.point ?? 0).toString(),
            });
            form.reset();
        } catch (error) {
            notifications.show({
                message: "Có lỗi xảy ra khi thêm hoạt động.",
                color: "red",
            });
        }
    };

    const columns = useMemo<MRT_ColumnDef<IStudentEvent>[]>(() => [
        { header: "Họ và tên", accessorKey: "studentName", },
        {
            header: "Điểm", accessorKey: "point", size: 80,
        },
        {
            header: "Đăng ký", accessorKey: "isRegistration", size: 80,
            accessorFn: (row) =>
                <MyCheckbox
                    checked={row.isRegistration ?? false}
                    readOnly
                />
        }
    ], [])

    if (studentEventQuery.isLoading) return "Loading...";

    return (
        <Group>
            <MyActionIconModal
                modalSize={"70%"}
                variant="transparent"
                onSubmit={handleSubmit}
                title="Danh sách sinh viên tham gia"
                icon={iconType === "number" ? <Text fz={"sm"} fw={400} span c={(eventValue?.participationCount ?? 0) > 0 ? "blue" : "black"}>{eventValue.participationCount ?? 0}</Text> : <IconUserPlus color="blue" />}
                disclosure={disc}
            >
                <Grid align="flex-start">
                    <Grid.Col span={{ base: 12, md: 7 }}>
                        <MySelect
                            label='Sinh viên'
                            data={
                                studentQuery.data?.map((studentEvent) => ({
                                    value: (studentEvent.id ?? '').toString(),
                                    label: studentEvent.fullName ?? '',
                                })) || []}
                            onChange={(value) => {
                                form.setFieldValue('studentId', Number(value))
                            }}
                            value={form.values.studentId ? form.values.studentId.toString() : null}
                            placeholder="Chọn sinh viên"
                            error={form.errors.studentId}
                        />
                    </Grid.Col>
                    <Grid.Col span={{ base: 12, md: 3 }}>
                        <MyNumberInput
                            label="Điểm"
                            hideControls
                            min={eventValue.minPoint}
                            {...form.getInputProps('point')}
                        />
                    </Grid.Col>
                    <Grid.Col span={{ base: 12, md: 2 }}>
                        <Flex direction="column" justify="flex-end" align="center" h={60}>
                            <MyButton
                                hidden={!permissionStore.state.currentPermissionPage?.isCreate}
                                onClick={handleSubmit} leftSection={<IconPlus />} color='blue'>
                                Thêm
                            </MyButton>
                        </Flex>
                    </Grid.Col>
                </Grid>

                <MyDataTable
                    enableRowNumbers={true}
                    enableColumnFilterModes={true}
                    enableColumnFilters={true}
                    columns={columns}
                    data={studentEventQuery.data || []}
                    renderRowActions={({ row }) => {
                        return (
                            <MyCenterFull>
                                <YouthUnionButtonDelete id={row.original.id!} name={row.original.studentName!} />
                            </MyCenterFull>
                        )
                    }}
                >
                </MyDataTable>
            </MyActionIconModal>
        </Group>
    )
}

