"use client"
import baseAxios from '@/api/config/baseAxios';
import { service_account } from '@/api/services/service_account';
import { service_studentsActivityParticipation } from '@/api/services/service_studentsActivityParticipation';
import { MyActionIconModal } from '@/components/ActionIcons/ActionIconModal/MyActionIconModal';
import { MyButton } from '@/components/Buttons/Button/MyButton';
import MyCenterFull from '@/components/CenterFull/MyCenterFull';
import MyCheckbox from '@/components/Checkbox/MyCheckbox';
import MySelect from '@/components/Combobox/Select/MySelect';
import { MyDataTable } from '@/components/DataDisplay/DataTable/MyDataTable';
import MyNumberInput from '@/components/Inputs/NumberInput/MyNumberInput';
import { IStudentEvent } from '@/interfaces/StudentEvent';
import { IStudentEventParticipation } from '@/interfaces/studentsActivityParticipation';
import { Grid, Group, Text } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { IconUserPlus, IconUsersPlus } from '@tabler/icons-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useMyReactQuery } from 'aq-fe-framework/hooks';
import { useStore_Permission } from 'aq-fe-framework/stores';
import { MRT_ColumnDef } from 'mantine-react-table';
import { useEffect, useMemo, useState } from 'react';
import { IMandatoryActivitiesEventInfoViewModel, IMandatoryActivitiesInfoViewModel } from './interfaces/IMandatoryActivitiesParticipationViewModel';
import MandatoryActivitiesButtonDelete from './MandatoryActivitiesButtonDelete';


export default function MandatoryActivitiesButtonUpdate({ eventValue, iconType }: { eventValue: IMandatoryActivitiesEventInfoViewModel, iconType?: String }) {
    const [isLoading, setIsLoading] = useState(false);
    const permissionStore = useStore_Permission()
    const disc = useDisclosure();
    const queryClient = useQueryClient();

    const studentEventQuery = useMyReactQuery({
        queryKey: ["MandatoryActivitiesButtonUpdate_GetBy", eventValue.id],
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

    const form = useForm<IStudentEvent>({
        initialValues: {
            studentId: -1,
            eventId: 0,
            point: 0,
            id: 0,
            isRegistration: false,
            isEnabled: false
        },
        validate: {
            studentId: (value) => {
                if (value === undefined || value === null || value === -1) {
                    return 'Vui lòng chọn sinh viên'
                }

                return null
            },
            point: (value) => {
                if (!value) return null;

                if (Number(value) < eventValue.minPoint!) {
                    return 'Điểm phải lớn hơn hoặc bằng điểm tối thiểu';
                } else if (Number(value) > eventValue.maxPoint!) {
                    return 'Điểm phải nhỏ hớn hoặc bằng điểm tối đa';
                }
                return null;

            },

        }
    })

    const queryDataList = [studentEventQuery, studentQuery]

    useEffect(() => {
        if (queryDataList.every((dataList) => dataList.isSuccess)) {
            setIsLoading(false);
        }
        else {
            setIsLoading(true);
        }
    }, queryDataList);

    const ENDPOINT = "StudentsActivityParticipation/Create"

    const mutation = useMutation({
        mutationFn: async (body: IStudentEventParticipation) => {
            const res = await baseAxios.post(ENDPOINT, body)
            return res
        }
    })

    const handleSubmit = async () => {
        try {
            const validationResult = form.validate()
            if (validationResult.hasErrors) return;

            await mutation.mutateAsync({
                StudentId: form.values.studentId,
                EventId: eventValue.id,
                Point: form.values.point?.toString(),
            } as IStudentEventParticipation,
            );

            queryClient.invalidateQueries({ queryKey: ["F_ifomc84mnz_Read"] })

            setIsLoading(false);
            form.reset();
        } catch (error) {
            console.log(error);
            notifications.show({
                message: "Có lỗi xảy ra khi thêm hoạt động.",
                color: "red",
            });
        }
    };

    const columns = useMemo<MRT_ColumnDef<IMandatoryActivitiesInfoViewModel>[]>(() => [
        { header: "Họ và tên", accessorKey: "studentName", },
        {
            header: "Điểm", accessorKey: "point", size: 80,
            accessorFn: (row) =>
                <MyCenterFull>
                    <Text> {row.point}</Text>
                </MyCenterFull>
        },
        {
            header: "Tham gia", accessorKey: "isRegistration", size: 80,
            accessorFn: (row) =>
                <MyCenterFull>
                    <MyCheckbox
                        checked={row.isRegistration}
                        readOnly
                    />
                </MyCenterFull>
        }
    ], [])

    return (
        <Group>
            <MyActionIconModal
                modalSize={"60%"}
                variant="transparent"
                onSubmit={handleSubmit}
                title="Danh sách sinh viên tham gia"
                icon={iconType === "number"
                    ? <Text fz={"sm"} fw={400} span c={(eventValue?.participationCount ?? 0) > 0 ? "blue" : "black"}>{eventValue.participationCount ?? 0}</Text>
                    : <IconUserPlus color="blue" />}
                disclosure={disc}
            >
                <Grid align="flex-start">
                    <Grid.Col span={3}>
                        <MySelect
                            label='Sinh viên'
                            data={
                                isLoading
                                    ? []
                                    : (
                                        studentQuery.data?.map((studentEvent) => ({
                                            value: (studentEvent.id ?? '').toString(),
                                            label: studentEvent.fullName ?? '',
                                        })) || []
                                    )
                            }
                            onChange={(value) => {
                                form.setFieldValue('studentId', Number(value))
                            }}
                            placeholder="Chọn sinh viên"
                            error={form.errors.studentId}
                        />
                    </Grid.Col>
                    <Grid.Col span={2}>
                        <MyNumberInput
                            label="Điểm"
                            hideControls
                            min={eventValue.minPoint}
                            {...form.getInputProps('point')}
                        />
                    </Grid.Col>
                    <Grid.Col span={1}>
                        <MyButton 
                            hidden={!permissionStore.state.currentPermissionPage?.isCreate}
                        mt={'2.8vh'} onClick={handleSubmit} leftSection={<IconUsersPlus />} color='blue'>
                            Thêm
                        </MyButton>
                    </Grid.Col>
                </Grid>

                <MyDataTable
                    enableRowNumbers={true}
                    enableColumnFilterModes={true}
                    enableColumnFilters={true}

                    columns={columns}
                    data={isLoading ? [] : (studentEventQuery.data || [])}

                    renderRowActions={({ row }) => {
                        return (
                            <MyCenterFull>
                                <MandatoryActivitiesButtonDelete id={row.original.id!} name={row.original.studentName!} />
                            </MyCenterFull>
                        )
                    }}
                >
                </MyDataTable>
            </MyActionIconModal>
        </Group>
    )
}