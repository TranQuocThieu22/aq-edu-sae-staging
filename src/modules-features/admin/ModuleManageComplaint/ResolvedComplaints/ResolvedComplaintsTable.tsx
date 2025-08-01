'use client';

import { service_eventComplaint } from "@/api/services/service_eventComplaint";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import { ENUM_EVENT_COMPLAINT_STATUS } from "@/constants/enum/global";
import { IEventComplaint } from "@/interfaces/eventComplaint";
import { MyHtmlWrapper } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo } from "react";
import EventProofModal from "./EventProofModal";
import ResolvedComplaintsButtonUpdate from "./ResolvedComplaintsButtonUpdate";

// ycdpwhp7ca- Khiếu nại đã xử lý 
export default function ResolvedComplaintsTable() {

  const Q_EventComplaint = useMyReactQuery({
    queryKey: ["getEventComplaint"],
    axiosFn: () => service_eventComplaint.getEventComplaint({
      status: 3
    }),
  })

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
    },
    {
      header: "Tên điều",
      accessorKey: "standardName",
    },
    {
      header: "Mã hoạt động",
      accessorKey: "eventCode",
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
    },
    {
      header: "Điểm cần khiếu nại",
      accessorKey: "complaintPoint",
    },

    {
      header: "File minh chứng",
      accessorKey: "path",
      size: 150,
      Cell: ({ row }) =>
        (row.original.path !== null && row.original.path !== "") && <MyCenterFull><EventProofModal key={row.original.path} filePath={row.original.path || ""} /></MyCenterFull>,
    },
    {
      header: "Điểm mới",
      accessorKey: "newPoint",
    },
    {
      header: "Ghi chú",
      accessorKey: "note",
    },
    {
      header: "Trạng thái",
      accessorKey: "status",
      accessorFn(originalRow) {
        return ENUM_EVENT_COMPLAINT_STATUS[originalRow.status!];
      },
    },
    // {
    //     header: "Người cập nhật",
    //     accessorKey: "nguoiCapNhat",
    // }
    // {
    //     header: "Ngày cập nhật",
    //     accessorKey: "ngayCapNhat",
    //     accessorFn(originalRow) {
    //         return U0DateToDDMMYYYString(new Date(originalRow.ngayCapNhat!));
    //     },
    // }
  ], []);

  const exportConfig = {
    fields: [
      { fieldName: "code", header: "Mã đơn vị" },
      { fieldName: "name", header: "Tên đơn vị" },
      { fieldName: "nguoiCapNhat", header: "Người cập nhật" },
      { fieldName: "ngayCapNhat", header: "Ngày cập nhật" },
    ],
  };

  if (Q_EventComplaint.isLoading) return "Loading...";
  if (Q_EventComplaint.isError) return "Đã xảy ra lỗi khi tải dữ liệu";

  return (
    <MyFieldset title={`Khiếu nại đã xử lý`}>
      <MyDataTable
        enableRowSelection={true}
        enableRowNumbers={true}
        columns={columns}
        data={Q_EventComplaint.data || []}
        renderRowActions={({ row }) => (
          <MyCenterFull>
            <ResolvedComplaintsButtonUpdate
              data={row.original} />
          </MyCenterFull>
        )}
      />
    </MyFieldset>
  );
}