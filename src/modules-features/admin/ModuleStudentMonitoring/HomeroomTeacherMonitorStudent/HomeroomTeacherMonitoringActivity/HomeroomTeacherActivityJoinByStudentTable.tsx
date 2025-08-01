'use client'

import { service_classActivityPlan } from "@/api/services/service_classActivityPlan";
import { service_event } from "@/api/services/service_event";
import { IEvent } from "@/interfaces/event";
import useS_Shared_ActivityPlan from "@/shared/ActivityPlan/useS_Shared_ActivityPlan";
import { Paper, Skeleton, Text } from "@mantine/core";
import { MyCenterFull, MyDataTable, MyFieldset, MyHtmlWrapper, MySelect } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { utils_date_dateToDDMMYYYString } from "aq-fe-framework/utils";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import ListStudentOfActivityButtonModal from "./ListStudentOfActivityButtonModal";

export default function HomeroomTeacherActivityJoinByStudentTable() {
    const [selectedClass, setSelectedClass] = useState<string>('')
    const activityPlanStore = useS_Shared_ActivityPlan()

    const Q_Class = useMyReactQuery({
        queryKey: ["HomeroomTeacherActivityJoinByStudentTableget_findByLecturer", activityPlanStore.state.ActivityPlan?.id],
        axiosFn: async () => {
            return await service_classActivityPlan.findByLecturer({
                activityPlanId: activityPlanStore.state.ActivityPlan?.id,
            })
        },
        options: {
            enabled: !!activityPlanStore.state.ActivityPlan?.id
        }
    })

    const Q_EventOnPlan = useMyReactQuery({
        queryKey: ["HomeroomTeacherActivityJoinByStudentTable_getEventOnPlan", activityPlanStore.state.ActivityPlan?.id],
        axiosFn: async () => {
            const res = await service_event.getEventOnPlan({
                standardId: undefined,
                host: 0,
                facultyId: 0,
                startDate: undefined,
                endDate: undefined,
                isOrganization: false,
                activityPlanId: activityPlanStore.state.ActivityPlan?.id ?? 0,
            })
            return res
        },
        options: {
            enabled: !!activityPlanStore.state.ActivityPlan?.id
        }
    })

    const columns = useMemo<MRT_ColumnDef<IEvent>[]>(() => [
        {
            header: "Điều",
            accessorKey: "standardCode",
            accessorFn: (row) => {
                if (row.code === undefined) return <MyCenterFull>
                    <Text fw={600} p={20} c={'#000'}>{row.standardCode}</Text>
                </MyCenterFull>
            }
        },
        {
            header: 'STT',
            Cell: ({ row }) => row.index + 1
        },
        { header: "Mã hoạt động", accessorKey: "code", size: 200 },
        {
            header: "Tên hoạt động", accessorKey: "name", size: 300, accessorFn: (row) => {
                return <MyHtmlWrapper html={row.name || ''} />
            }
        },
        { header: "Điểm tối đa", accessorKey: "maxPoint" },
        { header: "Số lượng SV dự kiến", accessorKey: "quantity" },
        { header: "Số lượng SV đã đăng ký", accessorKey: "registrationCount" },
        // { header: "Số lượng SV phụ trách đã đăng ký", accessorKey: "soluongSVPhuTrachDangKy" },
        { header: "Đối tượng SV", accessorKey: "facultyName", size: 250 },
        {
            header: "Từ ngày", accessorKey: "startDate", accessorFn(originalRow) {
                if (!originalRow.startDate) {
                    return '';
                }
                return utils_date_dateToDDMMYYYString(new Date(originalRow.startDate!));
            },
        },
        {
            header: "Đến ngày", accessorKey: "endDate", accessorFn(originalRow) {
                if (!originalRow.endDate) {
                    return '';
                }
                return utils_date_dateToDDMMYYYString(new Date(originalRow.endDate!));
            },
        },
        { header: "Địa điểm", accessorKey: "addressName" },
    ], [])

    // Group dữ liệu theo standardCode
    const groupedData = useMemo(() => {
        if (!Q_EventOnPlan.data) return []

        const sorted = Q_EventOnPlan.data.sort((a, b) => (a.standardCode || '').localeCompare(b.standardCode || ''))
        const grouped: IEvent[] = []
        const groupMap = new Map<string, IEvent[]>()

        // Group events theo standardCode
        sorted.forEach(event => {
            const standardCode = event.standardCode || ''
            if (!groupMap.has(standardCode)) {
                groupMap.set(standardCode, [])
            }
            groupMap.get(standardCode)!.push(event)
        })

        // Tạo dữ liệu với hàng header cho mỗi group
        groupMap.forEach((events, standardCode) => {
            // Thêm hàng header với chỉ có standardCode
            const headerRow: IEvent = {
                standardCode: standardCode,
            }
            grouped.push(headerRow)

            // Thêm tất cả events trong group
            events.forEach(event => {
                grouped.push(event)
            })
        })

        return grouped
    }, [Q_EventOnPlan.data])

    if (Q_EventOnPlan.isError) return "Không có dữ liệu...";
    if (Q_Class.isError) return "Không có dữ liệu...";

    return (
        <Paper p={20}>
            {
                Q_Class.isLoading ? <Skeleton
                    h={'40px'}
                    w={'200px'}
                /> :
                    <MySelect
                        w={350}
                        mb={20}
                        label="Chọn lớp:"
                        value={selectedClass}
                        data={[{ value: '', label: 'Tất cả' }, ...(Q_Class.data?.map(item => ({ value: item.class?.id!.toString() || '', label: item?.class?.name || '' })) || [])]}
                        defaultValue=""
                        onChange={(value) => {
                            setSelectedClass(value || '')
                        }}
                    />
            }
            {
                Q_EventOnPlan.isLoading ? <Skeleton
                    h={'400px'}
                    w={'100%'}
                /> :
                    <MyFieldset title="Danh sách hoạt động ngoại khóa" >
                        <MyDataTable
                            enableRowSelection={false}
                            enableRowNumbers={false}
                            columns={columns}
                            data={groupedData}
                            renderRowActions={({ row }) => {
                                if (row.original.code !== undefined) {
                                    return <ListStudentOfActivityButtonModal classId={selectedClass !== '' ? Number(selectedClass) : undefined} eventId={row.original.id!} />
                                }
                                return null;
                            }}
                        >
                        </MyDataTable>
                    </MyFieldset>}
        </Paper>
    )
}
