'use client';
import { service_account } from "@/api/services/service_account";
import { service_standard } from "@/api/services/service_standard";
import { service_studentsActivityRegistration } from "@/api/services/service_studentsActivityRegistration";
import AQButtonCreateByImportFile from "@/components/Buttons/ButtonCRUD/AQButtonCreateByImportFile";
import AQButtonExportData from "@/components/Buttons/ButtonCRUD/AQButtonExportData";
import MySelect from "@/components/Combobox/Select/MySelect";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { IStudentEvent } from "@/interfaces/StudentEvent";
import { utils_date_DateToDDMMYYYString } from "@/utils/date";
import { Card, Fieldset, Flex, Group, Tabs, Text } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { IAccount } from "aq-fe-framework/interfaces";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useEffect, useMemo, useState } from "react";
import StudentParticipationCardChart from "./ParticipationMonitoringCardChart";
import StudentParticipationCardInfo from "./ParticipationMonitoringCardInfo";

export default function ParticipationMonitoringTable() {
    const permissionStore = useStore_Permission()
    const [importData, setImportData] = useState(false);
    const studentSelect = useState<IAccount | undefined>();
    const standandSelect = useState<number | undefined>();
    const form_multiple = useForm<any>({
        initialValues: {
            importedData: []
        },
    });
    const Q_ActivityRegistration = useMyReactQuery({
        queryKey: ["F_tgkssmdo3u_Read_StudentsActivityRegistration_GetByStudent", studentSelect[0]?.id, standandSelect[0]],
        axiosFn: () => service_studentsActivityRegistration.getByStudent({
            studentId: studentSelect[0]?.id,
            standardId: standandSelect[0]
        }),
    });
    const Q_Standard = useMyReactQuery({
        queryKey: ["F_tgkssmdo3u_Read_Standard_GetAll"],
        axiosFn: () => service_standard.getAll(),
    });
    const Q_Student = useMyReactQuery({
        queryKey: ["students"],
        axiosFn: () => service_account.getStudentList({
            pageNumber: 1,
            pageSize: 100,
            isStudent: true,
        })
    })

    const columns = useMemo<MRT_ColumnDef<IStudentEvent>[]>(() => [
        { header: "Mã sự kiện", accessorKey: "event.code" },
        {
            header: "Tên sự kiện",
            accessorKey: "event.name",
            accessorFn: (row) => {
                return <Text dangerouslySetInnerHTML={{ __html: row?.event?.name || '' }} />
            }
        },
        { header: "Đơn vị tổ chức", accessorKey: "event.hostName" },
        { header: "Đơn vị ghi nhận", accessorKey: "event.reviewdName" },
        { header: "Đơn vị công nhận", accessorKey: "event.completedName" },
        { header: "Địa điểm tổ chức", accessorKey: "event.addressName" },
        {
            header: "Từ ngày", accessorKey: "event.startDate",
            accessorFn: (row) => utils_date_DateToDDMMYYYString(new Date(row.event?.startDate!))
        },
        {
            header: "Đến ngày", accessorKey: "event.endDate",
            accessorFn: (row) => utils_date_DateToDDMMYYYString(new Date(row.event?.endDate!))
        },
        { header: "Điểm", accessorKey: "point" },
    ], []);

    const exportConfig = {
        fields: [
            { fieldName: "code", header: "Mã đơn vị" },
            { fieldName: "name", header: "Tên đơn vị" },
            { fieldName: "nguoiCapNhat", header: "Người cập nhật" },
            { fieldName: "ngayCapNhat", header: "Ngày cập nhật" },
        ],
    };

    useEffect(() => {
        if (Q_Student.isSuccess && Q_Student.data && Q_Student.data.length > 0) {
            studentSelect[1](Q_Student.data[0]);
        }
    }, [Q_Student?.data])

    return (
        <MyFlexColumn>
            <Card shadow="sm" padding="sm" radius="md" withBorder>
                {
                    Q_Student.isLoading ? <Text>Loading...</Text> :
                        <MySelect
                            mb={10}
                            miw={300}
                            maw={400}
                            value={studentSelect[0]?.id?.toString()}
                            data={
                                Q_Student.data?.filter(item => item.id && item.fullName).map((item) => ({
                                    value: item.id!.toString(),
                                    label: `${item.fullName} - ${item.code}`
                                })) || []
                            }
                            onChange={(value) => {
                                studentSelect[1](Q_Student.data?.find(item => item.id == Number(value)))
                            }}
                            label="Sinh viên"
                        />
                }
                <Tabs defaultValue="gallery">
                    <Tabs.List>
                        <Tabs.Tab value="all" onClick={() => standandSelect[1](undefined)} >
                            Tất cả
                        </Tabs.Tab>
                        {Q_Standard && Q_Standard.data?.sort((a, b) => (a.id ?? 0) - (b.id ?? 0)).map((item, index) => (
                            <Tabs.Tab key={item.code} value={item.id?.toString() || ''}
                                onClick={() => { item.id !== undefined && standandSelect[1](item.id) }}
                            >
                                {'Điều ' + (index + 1)}
                            </Tabs.Tab>
                        ))}
                    </Tabs.List>
                    {Q_Standard && Q_Standard.data?.sort((a, b) => (a.id ?? 0) - (b.id ?? 0)).map((item) => (
                        <Tabs.Panel mt={10} key={item.id} value={item.id?.toString() || ''}>
                            <Card bg="var(--mantine-color-blue-light)" shadow="sm" fz={'sm'} padding="sm" radius="md" withBorder>
                                <Group gap={8}>
                                    <Text fw={'bold'} fz={'sm'}>Điều:</Text>
                                    <Text fz={'sm'}>{item.name}</Text>
                                </Group>
                                <Group gap={8}>
                                    <Text fz={'sm'} fw={'bold'}>Điểm:</Text>
                                    <Text fz={'sm'}>{item.maxPoint}</Text>
                                </Group>
                            </Card>
                        </Tabs.Panel>
                    ))}
                </Tabs>
            </Card>
            {
                (!studentSelect[0]) ? <Text mt={10} fw={'bold'}>Vui lòng chọn sinh viên</Text> : (
                    <Fieldset>
                        <Flex direction={'row'} mb={20}>
                            <StudentParticipationCardInfo student={studentSelect[0]} />
                            <StudentParticipationCardChart student={studentSelect[0]} />
                        </Flex>
                        {Q_ActivityRegistration.data && <MyDataTable
                            enableRowSelection={true}
                            enableRowNumbers={true}
                            renderTopToolbarCustomActions={({ table }) => (
                                <Group>
                                    <AQButtonCreateByImportFile
                                        hidden={!permissionStore.state.currentPermissionPage?.isCreate}
                                        setImportedData={setImportData}
                                        form={form_multiple}
                                        onSubmit={() => console.log(form_multiple.values)}
                                    >
                                        Import
                                    </AQButtonCreateByImportFile>
                                    {permissionStore.state.currentPermissionPage?.isExport &&
                                        <AQButtonExportData
                                            isAllData={true}
                                            objectName="dsClass"
                                            data={Q_ActivityRegistration.data!}
                                            exportConfig={exportConfig}
                                        />
                                    }
                                </Group>
                            )}
                            columns={columns}
                            data={Q_ActivityRegistration.data || []}
                            enableBottomToolbar={true}
                        />}
                        <Flex direction={'column'} gap={10} p={10}>
                            <Text fw={'bold'}>
                                - Hoạt động đã tham gia: {Q_ActivityRegistration.data?.length}
                            </Text>
                            <Text fw={'bold'}>
                                - Điểm của hoạt động đã tham gia: {Q_ActivityRegistration.data?.reduce((acc, item) => acc + (item.point || 0), 0)}
                            </Text>
                        </Flex>
                    </Fieldset>
                )
            }
        </MyFlexColumn>
    );
}