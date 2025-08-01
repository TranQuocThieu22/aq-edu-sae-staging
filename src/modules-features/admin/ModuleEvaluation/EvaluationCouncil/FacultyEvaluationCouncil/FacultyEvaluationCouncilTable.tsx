'use client'

import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import { Grid, Group, Table } from "@mantine/core";
import { MyButtonPrintTablePDF, MyDataTable, MyFlexColumn } from "aq-fe-framework/components";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo } from "react";
import FacultyEvaluationCouncilChart from "./FacultyEvaluationCouncilChart";
import { IFacultyEvaluationCouncilReportInfoViewModel, IFacultyEvaluationCouncilViewModel } from "./interfaces/IFacultyEvaluationCouncilViewModel";

export default function FacultyEvaluationCouncilTable({ data }: { data?: IFacultyEvaluationCouncilViewModel }) {

    const facultyReportColumns = useMemo<MRT_ColumnDef<IFacultyEvaluationCouncilReportInfoViewModel>[]>(() => [
        {
            header: "Mã sinh viên", accessorKey: "studentCode",
            mantineTableHeadCellProps: {
                align: 'center',
            },
            mantineTableBodyCellProps: {
                align: 'center',
            },
        },
        {
            header: "Tên sinh viên", accessorKey: "studentName",
            size: 300,
        },
        {
            header: "Tổng điểm", accessorKey: "schoolRankingPoint",
            mantineTableHeadCellProps: {
                align: 'center',
            },
            mantineTableBodyCellProps: {
                align: 'center',
            },
        },
        {
            header: "Xếp loại", accessorKey: "rateName",
            mantineTableHeadCellProps: {
                align: 'center',
            },
            mantineTableBodyCellProps: {
                align: 'center',
            },
        },
    ], []);

    const printConfig = {
        fields: [
            { header: "Mã sinh viên", fieldName: "studentCode" },
            { header: "Tên sinh viên", fieldName: "studentName" },
            { header: "Tổng điểm", fieldName: "schoolRankingPoint" },
            { header: "Xếp loại", fieldName: "rateName" },
        ],
        title: `Ngày in: ${new Date().toLocaleDateString()}`,

        showRowNumbers: false,
    }

    return (
        <MyFlexColumn >
            <MyFieldset title="Hội đồng đánh giá kết quả rèn luyện cấp Khoa" pt={20} >
                <Grid>
                    <Grid.Col span={{ base: 12, md: 6 }}>
                        {data && (
                            <Table highlightOnHover withTableBorder withColumnBorders >
                                <Table.Thead>
                                    <Table.Tr>
                                        <Table.Th bg="#cfe2ff" style={{ textAlign: 'center', borderColor: "#a6b5cc" }}>Xếp loại</Table.Th>
                                        <Table.Th bg="#cfe2ff" style={{ textAlign: 'center', borderColor: "#a6b5cc" }}>Số lượng</Table.Th>
                                        <Table.Th bg="#cfe2ff" style={{ textAlign: 'center', borderColor: "#a6b5cc" }}>Tỉ lệ</Table.Th>
                                    </Table.Tr>
                                </Table.Thead>
                                <Table.Tbody>
                                    {data?.rateInfo && data?.rateInfo.map((item, index) => (
                                        <Table.Tr key={index}>
                                            <Table.Td style={{ textAlign: 'center' }}>{item.rateName}</Table.Td>
                                            <Table.Td style={{ textAlign: 'center' }}>{item.count}</Table.Td>
                                            <Table.Td style={{ textAlign: 'center' }}>
                                                {data?.totalCount
                                                    ? `${(((item.count ?? 0) / data.totalCount) * 100).toFixed(2)} %`
                                                    : '0%'}
                                            </Table.Td>
                                        </Table.Tr>
                                    ))}
                                </Table.Tbody>
                            </Table>
                        )}
                    </Grid.Col>
                    <Grid.Col span={{ base: 12, md: 6 }}>
                        {data && <FacultyEvaluationCouncilChart rankingSchoolReport={data!} />}
                    </Grid.Col>
                    <Grid.Col span={{ base: 12, md: 12 }} mt={10}>
                        {data && <MyDataTable
                            enableRowSelection={true}
                            enableRowNumbers={true}
                            columns={facultyReportColumns}
                            data={data?.facultyReportDetails || []}
                            enableBottomToolbar={true}
                            renderTopToolbarCustomActions={({ table }) => (
                                <Group>
                                    <MyButtonPrintTablePDF color="blue"
                                        printConfig={printConfig}
                                        data={data?.facultyReportDetails || []}
                                    />
                                </Group>
                            )}
                        />}

                    </Grid.Col>
                </Grid>
            </MyFieldset>
        </MyFlexColumn>

    )
}