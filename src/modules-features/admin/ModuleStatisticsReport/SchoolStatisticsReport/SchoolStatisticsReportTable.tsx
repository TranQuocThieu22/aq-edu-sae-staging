import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import { Box, Group, Progress, Text } from "@mantine/core";
import { MyButtonPrintPDF } from "aq-fe-framework/components";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo } from "react";
import { ISchoolStatisticsReportFacultyInfoViewModel } from "./interfaces/ISchoolStatisticsReportViewModel";

export default function SchoolStatisticsReportTable({ data }: { data?: ISchoolStatisticsReportFacultyInfoViewModel[] }) {

    const permissionStore = useStore_Permission()
    const columns = useMemo<MRT_ColumnDef<ISchoolStatisticsReportFacultyInfoViewModel>[]>(() => [
        {
            accessorKey: "facultyName",
            header: "Khoa",
            enableSorting: true,
            accessorFn: (row) => <Text m={4}>{row.facultyName}</Text>,
        },
        {
            accessorKey: "facultTotalCount",
            header: "Tổng số lượng",
            enableSorting: true,
            mantineTableHeadCellProps: {
                align: 'center',
            },
            mantineTableBodyCellProps: {
                align: 'center',
            },
        },
        {
            accessorKey: "facultyOverFiftyPointCount",
            header: "Số sinh viên lớn hơn 50 điểm",
            enableSorting: true,
            mantineTableHeadCellProps: {
                align: 'center',
            },
            mantineTableBodyCellProps: {
                align: 'center',
            },
        },
        {
            header: "Tỉ lệ",
            enableSorting: false,
            accessorFn: (row) => {
                const total = row.facultTotalCount || 1;
                const over50 = row.facultyOverFiftyPointCount || 0;
                const percent = (over50 / total) * 100;
                return percent;
            },
            Cell: ({ cell }) => {
                const percent = cell.getValue<number>();
                const progressColor = percent < 50 ? 'red' : 'green';
                return <Progress h={20} value={percent} color={progressColor} />;
            },
            mantineTableHeadCellProps: {
                align: 'center',
            },
            mantineTableBodyCellProps: {
                align: 'center',
            },
        },
    ], []);

    const renderTable = () => {
        return (
            <MyDataTable
                columns={columns}
                data={data || []}
                enableRowNumbers
                enableSorting
                enableColumnFilters
                enableGlobalFilter
                enablePagination
                rowActionSize={180}
            />
        )
    }

    return (
        <>
            {permissionStore.state.currentPermissionPage?.isPrint && (
                <Group mt="md" mb={"md"} >
                    <Box w="100%" ta="end">
                        <MyButtonPrintPDF
                            color="blue"
                            variant="outline"
                            contentToPrint={renderTable()}
                        />
                    </Box>
                </Group>
            )}
            <MyDataTable
                columns={columns}
                data={data || []}
            />
        </>
    );
}