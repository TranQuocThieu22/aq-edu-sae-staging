import { BarChart } from '@mantine/charts';
import { Group, Paper, Text, useMantineColorScheme } from '@mantine/core';

interface ChartTooltipProps {
    label: string;
    payload: Record<string, any>[] | undefined;
}

function ChartTooltip({ label, payload }: ChartTooltipProps) {
    if (!payload) return null;
    return (
        <Paper px="md" py="sm" withBorder shadow="md" radius="md">
            <Text fw={500} mb={5}>
                {label}
            </Text>
            {payload.map((item: any) => (
                <Text key={item.name} c={"black"} fz="sm">
                    Tổng số SV xếp loại Yếu: {item.value}
                </Text>
            ))}
        </Paper>
    );
}

const data = [
    {
        unitId: 1,
        unitName: 'Khoa Công nghệ thông tin',
        totalStudentRankLevel5: 75
    },
    {
        unitId: 2,
        unitName: 'Khoa Quản trị kinh doanh',
        totalStudentRankLevel5: 50
    },
    {
        unitId: 3,
        unitName: 'Khoa Kinh tế',
        totalStudentRankLevel5: 30
    },
    {
        unitId: 4,
        unitName: 'Khoa Luật',
        totalStudentRankLevel5: 20
    },
    {
        unitId: 5,
        unitName: 'Khoa Ngoại ngữ',
        totalStudentRankLevel5: 10
    },
    {
        unitId: 6,
        unitName: 'Khoa Giáo dục thể chất',
        totalStudentRankLevel5: 5
    },
    {
        unitId: 7,
        unitName: 'Khoa Nghệ thuật',
        totalStudentRankLevel5: 15
    },
    {
        unitId: 8,
        unitName: 'Khoa Khoa học xã hội',
        totalStudentRankLevel5: 40
    },
    {
        unitId: 9,
        unitName: 'Khoa Khoa học tự nhiên',
        totalStudentRankLevel5: 60
    },
    {
        unitId: 10,
        unitName: 'Khoa Y Dược',
        totalStudentRankLevel5: 80
    },
    {
        unitId: 11,
        unitName: 'Khoa Nông nghiệp',
        totalStudentRankLevel5: 25
    },
    {
        unitId: 12,
        unitName: 'Khoa Môi trường',
        totalStudentRankLevel5: 35
    },
    {
        unitId: 13,
        unitName: 'Khoa Du lịch',
        totalStudentRankLevel5: 45
    },
    {
        unitId: 14,
        unitName: 'Khoa Kỹ thuật',
        totalStudentRankLevel5: 55
    },
    {
        unitId: 15,
        unitName: 'Khoa Thể thao',
        totalStudentRankLevel5: 65
    }
]

export default function HBarChart_CourseProgressPercentage() {
    const colorTheme = useMantineColorScheme()
    return (
        <Group>
            <Text mb={"20"}>Biểu đồ theo dõi phân bổ sinh viên xếp loại yếu</Text>
            <BarChart
                h={560}
                w={"96%"}
                data={data || []}
                dataKey="unitName"
                orientation="vertical"
                yAxisProps={{ width: 220 }}
                // xAxisProps={{ domain: [0, 100] }}
                tooltipProps={{
                    content: ({ label, payload }) => <ChartTooltip label={label} payload={payload} />,
                }}
                series={[{ name: 'totalStudentRankLevel5', color: '#eb5f1a', label: 'unitName' }]}
                barProps={{
                    label: {
                        position: 'right',
                        value: 'amount',
                        fill: colorTheme.colorScheme === 'dark' ? 'gray' : 'black',
                        // content: ({ value }) => `${value}%`,
                    }
                }}
                maxBarWidth={20}
                tickLine="x"
                yAxisLabel="Danh sách khoa"
                xAxisLabel="Tổng số sinh viên xếp loại yếu"
            />
        </Group>
    );
}