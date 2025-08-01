'use client'

import { service_aq } from "@/api/services/service_aq";
import MyCheckbox from "@/components/Checkbox/MyCheckbox";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { utils_date_DateToDDMMYYYString } from '@/utils/date';
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo } from "react";

export default function SyncDataHistoryTable() {
  const aqSyncQuery = useMyReactQuery({
    queryKey: ["aqSyncQuery"],
    axiosFn: () => service_aq.getAQSyncDataHistory({ pageSize: undefined, pageNumber: undefined })
  });

  const columns = useMemo<MRT_ColumnDef<IAQSyncDataHistory>[]>(() => [
    { header: "Năm học - học kì", accessorKey: "planName" },
    { header: "Số lượng sinh viên đã đánh giá", accessorKey: "studentCount", size: 230 },
    {
      header: "Đã chuyển", accessorKey: "isSuccess",
      accessorFn(row) {
        return <MyCheckbox checked={row.isSuccess} readOnly />
      },
    },
    {
      header: "Ngày chuyển", accessorKey: "syncDate",
      accessorFn(row) {
        return utils_date_DateToDDMMYYYString(new Date());
      },
    },
  ], [])

  if (aqSyncQuery.isLoading) return "Loading...";
  if (aqSyncQuery.isError) return "Không có dữ liệu...";

  return (
    <MyFlexColumn>
      <MyDataTable
        initialState={{
          pagination: { pageIndex: 0, pageSize: 10 },
          columnVisibility: { modifiedFullName: false, modifiedBy: false },
        }}
        enableRowSelection={false}
        enableRowNumbers={true}
        columns={columns}
        data={aqSyncQuery.data || []}
      >

      </MyDataTable>
    </MyFlexColumn>
  )
}