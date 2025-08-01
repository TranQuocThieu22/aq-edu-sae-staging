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
                    Số lượng đăng ký: {item.value}
                </Text>
            ))}
        </Paper>
    );
}

const data = [
    {
        activityId: 1,
        activityName: 'Hội thảo Tài chính Kế toán cho doanh nghiệp nhỏ',
        totalRegistration: 45
    },
    {
        activityId: 2,
        activityName: 'Workshop Phân tích mẫu đất trong nông nghiệp',
        totalRegistration: 52
    },
    {
        activityId: 3,
        activityName: 'Seminar Văn học cổ điển thế kỷ XIX',
        totalRegistration: 68
    },
    {
        activityId: 4,
        activityName: 'Triển lãm mẫu kiến trúc đô thị',
        totalRegistration: 79
    },
    {
        activityId: 5,
        activityName: 'Cuộc thi Biện luận Triết học',
        totalRegistration: 87
    }
]

export default function HBarChart_Top5LeastRegisteredActivity() {
    const colorTheme = useMantineColorScheme()
    return (
        <Group>
            <Text mb={"20"}>Biểu đồ theo dõi 5 hoạt động ngoại khóa ít người đăng ký nhất</Text>
            <BarChart
                h={300}
                w={"96%"}
                data={[...data].sort((a, b) => a.totalRegistration - b.totalRegistration) || []}
                dataKey="activityName"
                orientation="vertical"
                yAxisProps={{ width: 300 }}
                // xAxisProps={{ domain: [0, 100] }}
                tooltipProps={{
                    content: ({ label, payload }) => <ChartTooltip label={label} payload={payload} />,
                }}
                series={[{ name: 'totalRegistration', color: '#e02b35', label: 'activityName' }]}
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
                yAxisLabel="Số lượng đăng ký"
                xAxisLabel="Tên hoạt động ngoại khóa"
            />
        </Group>
    );
}