'use client';
import { service_account } from "@/api/services/service_account";
import { service_event } from "@/api/services/service_event";
import { service_studentsActivityRegistration } from "@/api/services/service_studentsActivityRegistration";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import MyHtmlWrapper from "@/components/Layouts/HtmlWrapper/MyHtmlWrapper";
import { IEvent } from "@/interfaces/event";
import { IStudentEvent } from "@/interfaces/StudentEvent";
import { utils_date_DateToDDMMYYYString } from "@/utils/date";
import { Box, Flex, Paper, Text } from "@mantine/core";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo } from "react";
import ActivityInfoBarChart from "./ActivityInfoBarChart";
import RegisterActivityButton from "./RegisterActivityButton";


export default function ActivityPlanningLayout() {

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

    const Q_Event_StudentRegis = useMyReactQuery({
        queryKey: ["Q_GetStudentRegis"],
        axiosFn: () => service_event.getStudentRegis(),
    })

    const Q_Event_StudentRegisList = useMemo(() => {
        if (!Q_Event_StudentRegis.data || !Q_ActivityRegistration.data) return [];

        // Lấy danh sách eventId đã đăng ký
        const registeredEventIds = Q_ActivityRegistration.data.map(item => item.eventId);

        // Lọc ra những item chưa đăng ký
        return Q_Event_StudentRegis.data.filter(row => !registeredEventIds.includes(row.id));
    }, [Q_Event_StudentRegis.data, Q_ActivityRegistration.data]);


    const eventQuantityCount = useMemo(() => {
        if (!Q_ActivityRegistration.data) return 0;
        return Q_ActivityRegistration.data.filter(row => row.event?.name).length;
    }, [Q_ActivityRegistration.data]);

    // Cột dữ liệu cho bảng hoạt động
    const columns = useMemo<MRT_ColumnDef<IStudentEvent>[]>(() => [
        { header: "Điều", accessorKey: "event.standardCode", size: 50 },
        {
            header: "Hoạt động ngoại khóa", size: 350,
            accessorFn: (row) => row.event?.name ? <MyHtmlWrapper html={row.event.name} /> : ''
        },
        { header: "Đơn vị tổ chức", accessorKey: "event.hostName" },
        { header: "Đơn vị ghi nhận", accessorKey: "event.reviewdName", size: 190 },
        { header: "Đơn vị công nhận", accessorKey: "event.completedName", size: 210 },
        { header: "Địa điểm tổ chức", accessorKey: "event.addressName" },
        {
            header: "Từ ngày", accessorKey: "event.startDate",
            accessorFn: (row) =>
                row.event?.startDate
                    ? utils_date_DateToDDMMYYYString(new Date(row.event.startDate))
                    : "",
        },
        {
            header: "Đến ngày", accessorKey: "event.endDate",
            accessorFn: (row) =>
                row.event?.endDate
                    ? utils_date_DateToDDMMYYYString(new Date(row.event.endDate))
                    : "",
        },
        { header: "SLSV dự kiến", accessorKey: "event.quantity" },
        { header: "Điểm tối đa", accessorKey: "event.maxPoint", size: 160 },
        { header: "Điểm trừ", accessorKey: "event.minPoint", size: 160 },
        { header: "Đối tượng SV", accessorKey: "event.facultyName" },
        {
            header: "Người cập nhật",
            accessorKey: "nguoiCapNhat",
            meta: { visible: false }
        }
    ], [])
    // Cột dữ liệu cho bảng hoạt động đã đăng ký
    const columnsStudentRegis = useMemo<MRT_ColumnDef<IEvent>[]>(() => [
        { header: "Điều", accessorKey: "standardCode", size: 50 },
        {
            header: "Hoạt động ngoại khóa", size: 360,
            accessorFn: (row) =>
                row.name ? <MyHtmlWrapper html={row.name} /> : "",
        },
        { header: "Đơn vị tổ chức", accessorKey: "hostName" },
        { header: "Đơn vị ghi nhận", accessorKey: "reviewdName", size: 190 },
        { header: "Đơn vị công nhận", accessorKey: "completedName", size: 210 },
        { header: "Địa điểm tổ chức", accessorKey: "addressName" },
        {
            header: "Từ ngày", accessorKey: "startDate",
            accessorFn: (row) =>
                row.startDate
                    ? utils_date_DateToDDMMYYYString(new Date(row.startDate))
                    : "",
        },
        {
            header: "Đến ngày", accessorKey: "endDate",
            accessorFn: (row) =>
                row.endDate
                    ? utils_date_DateToDDMMYYYString(new Date(row.endDate))
                    : "",
        },
        { header: "SLSV dự kiến", accessorKey: "quantity" },
        { header: "Điểm tối đa", accessorKey: "maxPoint", size: 160 },
        { header: "Điểm trừ", accessorKey: "minPoint", size: 160 },
        { header: "Đối tượng SV", accessorKey: "facultyName" },
        {
            header: "Người cập nhật",
            accessorKey: "nguoiCapNhat",
            meta: { visible: false }
        },
        {
            header: "Ngày cập nhật",
            accessorKey: "ngayCapNhat",
            // accessorFn: (row) =>
            //     row.ngayCapNhat
            //         ? utils_date_DateToDDMMYYYString(new Date(row.ngayCapNhat))
            //         : "",
            meta: { visible: false }
        }
    ], [])

    if (Q_ActivityRegistration.isLoading) return "Loading...";
    return (
        <Box>
            <Paper
                p={10}
                my={20}
            >
                <Text fw={700} size="xl">Thông tin sinh viên</Text>
                <Flex align={'center'} mt={3}> <Text fw={700} size="sx" ml={10} mr={3}>-Tên SV:</Text> <Text size="md">{currentUser.fullName}</Text></Flex>
            </Paper>
            <Box>
                <MyFieldset title="Danh sách hoạt động tùy chọn">
                    <MyDataTable
                        enableRowNumbers={true}
                        columns={columnsStudentRegis}
                        data={Q_Event_StudentRegisList || []}
                        renderRowActions={({ row }) => {
                            return (
                                <>
                                    <RegisterActivityButton data={row.original} />
                                </>
                            )
                        }}
                    >
                    </MyDataTable>
                </MyFieldset>

            </Box>
            <Box mt={20}>
                <MyFieldset title="Danh sách hoạt động đã đăng ký">
                    <MyDataTable
                        enableRowNumbers={true}
                        columns={columns}
                        data={Q_ActivityRegistration.data || []}
                    >
                    </MyDataTable>
                    <Text my={10} c="blue">Tổng hoạt động đã tham gia: {eventQuantityCount}</Text>
                    <Text c="blue">Tổng điểm của hoạt động đã tham gia: 0</Text>

                </MyFieldset>
            </Box>
            <ActivityInfoBarChart />
        </Box>
    )
}