'use client'
import { Flex, Table } from "@mantine/core";
import FacultyStatisticsReportChart from "./FacultyStatisticsReportChart";
import { IFacultyStatisticsReportRateInfoViewModel } from "./interfaces/IFacultyStatisticsReportViewModel";

export default function FacultyStatisticsReportResult({ data }: { data?: IFacultyStatisticsReportRateInfoViewModel[] }) {

    if (!data || data.length === 0) {
        return null; // Hoặc có thể hiển thị một thông báo nào đó nếu không có dữ liệu
    }

    return (
        <Flex direction={'row'} mt={20} align={'start'} gap={10} style={{ width: '100%' }}>
            <Flex flex={1}>
                <Table highlightOnHover withTableBorder withColumnBorders >
                    <Table.Thead>
                        <Table.Tr>
                            <Table.Th bg="#cfe2ff" style={{ textAlign: 'center', borderColor: "#a6b5cc", color: '#000' }}>Xếp loại</Table.Th>
                            <Table.Th bg="#cfe2ff" style={{ textAlign: 'center', borderColor: "#a6b5cc", color: '#000' }}>Số lượng</Table.Th>
                            <Table.Th bg="#cfe2ff" style={{ textAlign: 'center', borderColor: "#a6b5cc", color: '#000' }}>Tỉ lệ</Table.Th>
                        </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                        {
                            data.map((item, index) => (
                                <Table.Tr key={index}>
                                    <Table.Td style={{ textAlign: 'center' }}>{item.rateName}</Table.Td>
                                    <Table.Td style={{ textAlign: 'center' }}>{item.count}</Table.Td>
                                    <Table.Td style={{ textAlign: 'center' }}>
                                        {item.count && item.count > 0 ? ((item.count ?? 0) / data.reduce((sum, item) => sum + (item.count ?? 0), 0) * 100).toFixed(2) : 0} %
                                    </Table.Td>
                                </Table.Tr>
                            ))
                        }
                    </Table.Tbody>
                </Table>
            </Flex>
            <FacultyStatisticsReportChart data={data} />
        </Flex>
    );
}