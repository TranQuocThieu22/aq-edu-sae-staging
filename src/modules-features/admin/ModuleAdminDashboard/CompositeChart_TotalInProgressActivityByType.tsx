import { CompositeChart } from "@mantine/charts";
import { Group, Paper, Text } from "@mantine/core";

export const data = [
    {
        date: '21 Tháng 3',
        TotalDueActivity: 20,
        InProgressPresetActivity: 7,
        InProgressExtraCurricularActivity: 3,
    },
    {
        date: '22 Tháng 3',
        TotalDueActivity: 10,
        InProgressPresetActivity: 0,
        InProgressExtraCurricularActivity: 1,
    },
    {
        date: '23 Tháng 3',
        TotalDueActivity: 9,
        InProgressPresetActivity: 0,
        InProgressExtraCurricularActivity: 0,
    },
    {
        date: '24 Tháng 3',
        TotalDueActivity: 9,
        InProgressPresetActivity: 4,
        InProgressExtraCurricularActivity: 2,
    },
    {
        date: '25 Tháng 3',
        TotalDueActivity: 6,
        InProgressPresetActivity: 1,
        InProgressExtraCurricularActivity: 2,
    },
    {
        date: '26 Tháng 3',
        TotalDueActivity: 5,
        InProgressPresetActivity: 1,
        InProgressExtraCurricularActivity: 1,
    },
    {
        date: '27 Tháng 3',
        TotalDueActivity: 4,
        InProgressPresetActivity: 0,
        InProgressExtraCurricularActivity: 0,
    },
    {
        date: '28 Tháng 3',
        TotalDueActivity: 3,
        InProgressPresetActivity: 0,
        InProgressExtraCurricularActivity: 0,
    },
    {
        date: '29 Tháng 3',
        TotalDueActivity: 2,
        InProgressPresetActivity: 1,
        InProgressExtraCurricularActivity: 0,
    },
    {
        date: '30 Tháng 3',
        TotalDueActivity: 1,
        InProgressPresetActivity: 0,
        InProgressExtraCurricularActivity: 0,
    },
    {
        date: '31 Tháng 3',
        TotalDueActivity: 0,
        InProgressPresetActivity: 0,
        InProgressExtraCurricularActivity: 0,
    },
    {
        date: '1 Tháng 4',
        TotalDueActivity: 0,
        InProgressPresetActivity: 0,
        InProgressExtraCurricularActivity: 0,
    },
];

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
                <Text
                    key={item.name}
                    c={item.color}
                    fw={500}
                    fz="sm">
                    {/* {item.name}: {item.value} */}
                    {item.name === 'TotalDueActivity' ? 'Tổng số hoạt động' : item.name === 'InProgressPresetActivity' ? 'Hoạt động cố định' : 'Hoạt động ngoại khóa'}: {item.value}
                </Text>
            ))}
        </Paper>
    );
}

export default function CompositeChart_TotalInProgressActivityByType() {

    return (
        <>
            <Group>
                <Text mb={"50"}>Biểu đồ theo dõi tiến độ triển khai đến thời điểm hiện tại</Text>
                <CompositeChart
                    h={300}
                    data={data}
                    dataKey="date"
                    withPointLabels
                    withLegend
                    legendProps={{ verticalAlign: 'bottom', height: 50 }}
                    maxBarWidth={30}
                    series={[
                        {
                            type: 'line',
                            name: 'TotalDueActivity',
                            color: 'yellow.6',
                            label: 'Tổng số hoạt động'
                        },
                        {
                            type: 'line',
                            name: 'InProgressPresetActivity',
                            color: 'pink.6',
                            label: 'Hoạt động cố định'
                        },
                        {
                            type: 'line',
                            name: 'InProgressExtraCurricularActivity',
                            color: 'cyan.6',
                            label: 'Hoạt động ngoại khóa'
                        },
                    ]}
                    tooltipProps={{
                        content: ({ label, payload }) => <ChartTooltip label={label} payload={payload} />,
                    }}
                    curveType="monotone"
                />
            </Group>
        </>
    )
}