'use client'

import { service_account } from "@/api/services/service_account";
import { service_studentsActivityRegistration } from "@/api/services/service_studentsActivityRegistration";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import MyHtmlWrapper from "@/components/Layouts/HtmlWrapper/MyHtmlWrapper";
import { IStudentEvent } from "@/interfaces/StudentEvent";
import { utils_date_DateToDDMMYYYString } from '@/utils/date';
import { Flex, Paper, Text } from "@mantine/core";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo } from "react";

export default function ActivityExecutionPlanLayout() {

    const currentUserQuery = useMyReactQuery({
        queryKey: ["Q_StudentInfo"],
        axiosFn: () => service_account.getCurrentUser()
    });

    const currentUser = useMemo(() => {
        if (!currentUserQuery.data) return {};
        return currentUserQuery.data;
    }, [currentUserQuery.data]);

    const Q_ActivityRegistration = useMyReactQuery({
        queryKey: ["Q_StudentsActivityRegistration_GetByStudent", currentUser.id],
        axiosFn: () => service_studentsActivityRegistration.getByStudent({
            studentId: currentUser.id
        }),
    });

    const eventQuantityCount = useMemo(() => {
        if (!Q_ActivityRegistration.data) return 0;
        return Q_ActivityRegistration.data.filter(row => row.event?.name).length;
    }, [Q_ActivityRegistration.data]);

    const eventTotalScoreArchived = useMemo(() => {
        if (!Q_ActivityRegistration.data) return 0;

        return Q_ActivityRegistration.data.reduce((total, row) => {
            // chỉ cộng nếu có tên sự kiện và có point hợp lệ
            if (typeof row.point === "number") {
                return total + row.point;
            }
            return total;
        }, 0);
    }, [Q_ActivityRegistration.data]);


    const columns = useMemo<MRT_ColumnDef<IStudentEvent>[]>(() => [

        { header: "Điều", accessorKey: "event.standardCode", size: 50 },
        {
            header: "Hoạt động ngoại khóa",
            accessorKey: "name",
            accessorFn: (row) => row.name ? <MyHtmlWrapper html={row.name} /> : ''
        },
        { header: "Đơn vị tổ chức", accessorKey: "event.hostName" },
        { header: "Đơn vị ghi nhận", accessorKey: "event.reviewdName", size: 190 },
        { header: "Đơn vị công nhận", accessorKey: "event.completedName", size: 210 },
        { header: "Địa điểm tổ chức", accessorKey: "event.addressName" },
        { header: "SLSV dự kiến", accessorKey: "event.quantity" },
        { header: "Điểm tối đa", accessorKey: "event.maxPoint", size: 160 },
        { header: "Điểm trừ", accessorKey: "event.minPoint", size: 160 },
        { header: "Đối tượng SV", accessorKey: "event.facultyName" },
        {
            header: "Từ ngày",
            accessorKey: "event.startDate",
            accessorFn: (row) =>
                row.event?.startDate
                    ? utils_date_DateToDDMMYYYString(new Date(row.event.startDate))
                    : ''
        },
        {
            header: "Từ ngày",
            accessorKey: "event.endDate",
            accessorFn: (row) =>
                row.event?.endDate
                    ? utils_date_DateToDDMMYYYString(new Date(row.event.endDate))
                    : ''
        },
        {
            header: "Người cập nhật",
            accessorKey: "nguoiCapNhat",
            meta: { visible: false }
        },

    ], [])

    if (Q_ActivityRegistration.isLoading) return "Loading...";

    return (<>
        <Paper p={"md"}>
            <Flex
                mih={50}
                gap="md"
                justify="flex-start"
                align="flex-start"
                direction="column"
                wrap="wrap"
            >
                <Text size="lg" fw={700}>
                    Thông tin sinh viên
                </Text>
                <Flex gap="md"
                    justify="flex-start"
                    align="flex-start"
                    direction="row"
                    wrap="wrap">
                    <Text ml="20" fw={"bold"}>-Tên SV: </Text>
                    <Text>{currentUser.fullName}</Text>
                </Flex>
            </Flex>
        </Paper>
        <MyFlexColumn>
            <MyFieldset mt="20" title='Danh sách hoạt động đã đăng ký'>
                <MyDataTable
                    enableRowNumbers={true}
                    columns={columns}
                    data={Q_ActivityRegistration.data || []}
                />
            </MyFieldset>
            <Text ml="20" fw={"bold"} c={"blue"}>Tổng hoạt động đã tham gia: {eventQuantityCount}</Text>
            <Text ml="20" fw={"bold"} c={"blue"}>Tổng điểm của hoạt động đã tham gia: {eventTotalScoreArchived}</Text>
        </MyFlexColumn>
    </>)
}