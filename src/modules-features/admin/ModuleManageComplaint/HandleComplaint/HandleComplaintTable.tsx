'use client';

import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";

import { service_eventComplaint } from "@/api/services/service_eventComplaint";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import MyHtmlWrapper from "@/components/Layouts/HtmlWrapper/MyHtmlWrapper";
import { ENUM_EVENT_COMPLAINT_STATUS } from "@/constants/enum/global";
import { IEventComplaint } from "@/interfaces/eventComplaint";
import { utils_date_DateToDDMMYYYString } from "@/utils/date";
import { useForm } from "@mantine/form";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo } from "react";
import EventProofModal from "./EventProofModal";
import HandleComplaintButtonUpdate from "./HandleComplaintButtonUpdate";

export default function HandleComplaintTable() {
    const query_Eventcomplaint_GetAll = useMyReactQuery({
        queryKey: ["getEventComplaint"],
        axiosFn: () => service_eventComplaint.getEventComplaint(),
    });
    // Hiện tại chưa có api lấy được 2 status "Khiếu nại mới" và "Đã xử lý", nên tạm lấy hết

    const form_multiple = useForm<any>({
        initialValues: {
            importedData: []
        },
    });

    const columns = useMemo<MRT_ColumnDef<IEventComplaint>[]>(() => [
        {
            header: "Mã sinh viên",
            accessorKey: "studentCode",
        },
        {
            header: "Tên sinh viên",
            accessorKey: "studentName",
        },
        {
            header: "Khoa",
            accessorKey: "facultyName",
        },
        {
            header: "Mã điều",
            accessorKey: "standardCode",
            size: 150,
            mantineTableBodyCellProps: {
                align: 'center',
            },
        },
        {
            header: "Tên điều",
            accessorKey: "standardName",
        },
        {
            header: "Mã hoạt động",
            accessorKey: "eventCode",
            mantineTableBodyCellProps: {
                align: 'center',
            },
        },
        {
            header: "Tên hoạt động",
            accessorKey: "eventName",
            accessorFn: (row) => {
                return <MyHtmlWrapper html={row.eventName || ""} />
            }

        },
        {
            header: "Điểm cũ",
            accessorKey: "point",
            size: 150,
            mantineTableBodyCellProps: {
                align: 'center',
            },
        },
        {
            header: "Điểm cần khiếu nại",
            accessorKey: "complaintPoint",
            size: 150,
            mantineTableBodyCellProps: {
                align: 'center',
            },
        },
        {
            header: "File",
            accessorKey: "path",
            enableSorting: false,
            size: 90,
            mantineTableBodyCellProps: {
                align: 'center',
            },
            accessorFn: (row) =>
                row.path == null || row.path == "" ? "" : <EventProofModal filePath={row.path} />,
        },
        {
            header: "Điểm mới",
            accessorKey: "newPoint",
            size: 150,
            mantineTableBodyCellProps: {
                align: 'center',
            },
        },
        {
            header: "Ghi chú",
            accessorKey: "note",
        },
        {
            header: "Trạng thái",
            accessorKey: "status",
            accessorFn: (row) => {
                return row.status == null || row.status == undefined ? "Không xác định" : ENUM_EVENT_COMPLAINT_STATUS[row.status];
            }
        },
        {
            header: "Người cập nhật",
            accessorKey: "nguoiCapNhat",
        },
        {
            header: "Ngày cập nhật",
            accessorKey: "ngayCapNhat",
            accessorFn(originalRow) {
                return utils_date_DateToDDMMYYYString(new Date(originalRow.ngayCapNhat!));
            },
        }
    ], [query_Eventcomplaint_GetAll?.data]);


    const exportConfig = {
        fields: [
            { fieldName: "studentId", header: "Mã sinh viên" },
            { fieldName: "studentName", header: "Tên sinh viên" },
            { fieldName: "faculty", header: "Khoa" },
            { fieldName: "subjectId", header: "Mã điều" },
            { fieldName: "subjectName", header: "Tên điều" },
            { fieldName: "activityId", header: "Mã hoạt động" },
            { fieldName: "activityName", header: "Tên hoạt động" },
            { fieldName: "oldScore", header: "Điểm cũ" },
            { fieldName: "disputedScore", header: "Điểm cần khiếu nại" },
            { fieldName: "file", header: "File minh chứng" },
            { fieldName: "newScore", header: "Điểm mới" },
            { fieldName: "note", header: "Ghi chú" },
            { fieldName: "status", header: "Trạng thái" },
            { fieldName: "nguoiCapNhat", header: "Người cập nhật" },
            { fieldName: "ngayCapNhat", header: "Ngày cập nhật" },
        ],
    };

    // Kiểm tra trạng thái của query
    if (query_Eventcomplaint_GetAll.isLoading) return "Đang tải dữ liệu...";
    if (query_Eventcomplaint_GetAll.isError) return "Không có dữ liệu...";

    return (
        <MyFieldset title={`Xử lý khiếu nại`}>
            <MyDataTable
                enableRowSelection={true}
                enableRowNumbers={true}
                columns={columns}
                data={query_Eventcomplaint_GetAll.data?.filter(item => item.status! !== 3) || []}
                renderRowActions={({ row }) => (
                    <MyCenterFull>
                        <HandleComplaintButtonUpdate
                            values={row.original} />
                    </MyCenterFull>
                )}
            />
        </MyFieldset>
    )
}
