'use client'

import { Flex, Text } from "@mantine/core";
import { MyButtonPrintPDF, MyDataTable } from 'aq-fe-framework/components';
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo } from "react";
import { IFacultyStatisticsReportStudentInfoViewModel } from "./interfaces/IFacultyStatisticsReportViewModel";

export default function FacultyStatisticsReportTable({ data }: { data?: IFacultyStatisticsReportStudentInfoViewModel[] }) {

  const permissionStore = useStore_Permission()
  const columns = useMemo<MRT_ColumnDef<IFacultyStatisticsReportStudentInfoViewModel>[]>(
    () => [
      {
        accessorKey: "studentCode",
        header: "Mã sinh viên",
        enableSorting: true,
      },
      {
        accessorKey: "studentName",
        header: "Tên sinh viên",
        enableSorting: true,
        accessorFn: (row) => <Text m={4}>{row.studentName}</Text>,
      },
      {
        accessorKey: "studentRankingPoint",
        header: "Điểm của sinh viên",
        enableSorting: true,
        mantineTableHeadCellProps: {
          align: 'center',
        },
        mantineTableBodyCellProps: {
          align: 'center',
        },
      },
      {
        accessorKey: "rateName",
        header: "Xếp loại",
        enableSorting: true,
        mantineTableHeadCellProps: {
          align: 'center',
        },
        mantineTableBodyCellProps: {
          align: 'center',
        },
      },
    ],
    []
  );

  const renderTable = () => {
    return (
      <MyDataTable
        columns={columns}
        data={data || []}
        enableRowNumbers
        enableColumnFilters
        enableGlobalFilter
        enablePagination
        rowActionSize={180}
      />
    )
  }

  return (
    <Flex direction={'column'} mt={20} gap={10} style={{ width: '100%' }}>
      {permissionStore.state.currentPermissionPage?.isPrint && (
        <MyButtonPrintPDF
          ml={'auto'}
          color="blue"
          variant="outline"
          contentToPrint={renderTable()}
        />
      )}
      {renderTable()}
    </Flex>
  );
}