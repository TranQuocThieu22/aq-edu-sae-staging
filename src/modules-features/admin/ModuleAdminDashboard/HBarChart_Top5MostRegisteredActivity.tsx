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
        activityName: 'Hướng nghiệp khoa Công nghệ thông tin',
        totalRegistration: 510
    },
    {
        activityId: 2,
        activityName: 'Workshop Kỹ năng lập trình nâng cao',
        totalRegistration: 485
    },
    {
        activityId: 3,
        activityName: 'Talkshow Startup Công nghệ',
        totalRegistration: 450
    },
    {
        activityId: 4,
        activityName: 'Cuộc thi Hackathon Đổi mới sáng tạo',
        totalRegistration: 420
    },
    {
        activityId: 5,
        activityName: 'Hội thảo Trí tuệ nhân tạo và ứng dụng',
        totalRegistration: 398
    }
]

export default function HBarChart_Top5MostRegisteredActivity() {
    const colorTheme = useMantineColorScheme()
    return (
        <Group>
            <Text mb={"20"}>Biểu đồ theo dõi 5 hoạt động ngoại khóa nhiều người đăng ký nhất</Text>
            <BarChart
                h={300}
                w={"96%"}
                data={[...data].sort((a, b) => b.totalRegistration - a.totalRegistration) || []}
                dataKey="activityName"
                orientation="vertical"
                yAxisProps={{ width: 300 }}
                // xAxisProps={{ domain: [0, 100] }}
                tooltipProps={{
                    content: ({ label, payload }) => <ChartTooltip label={label} payload={payload} />,
                }}
                series={[{ name: 'totalRegistration', color: '#59a89c', label: 'activityName' }]}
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