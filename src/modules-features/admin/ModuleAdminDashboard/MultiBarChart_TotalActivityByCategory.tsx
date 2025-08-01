import { BarChart } from "@mantine/charts";
import { Group, Paper, Text, useMantineColorScheme } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

export const data = [
    { activity_category: 'Điều 1', presetActivity: 5, customActivity: 24 },
    { activity_category: 'Điều 2', presetActivity: 12, customActivity: 35 },
    { activity_category: 'Điều 3', presetActivity: 24, customActivity: 13 },
    { activity_category: 'Điều 4', presetActivity: 34, customActivity: 4 },
    { activity_category: 'Điều 5', presetActivity: 4, customActivity: 35 },
    // { activity_category: 'Điều 6', presetActivity: 13, customActivity: 46 },
    // { activity_category: 'Điều 7', presetActivity: 56, customActivity: 4 },
    // { activity_category: 'Điều 8', presetActivity: 24, customActivity: 13 },
    // { activity_category: 'Điều 9', presetActivity: 5, customActivity: 56 },
    // { activity_category: 'Điều 10', presetActivity: 46, customActivity: 24 },
];

interface ChartTooltipProps {
    label: string;
    payload: Record<string, any>[] | undefined;
}

function ChartTooltip({ label, payload }: ChartTooltipProps) {
    if (!payload) return null;

    return (
        <Paper px="md" py="sm" withBorder shadow="md" radius="md">
            <Text fw={360} mb={5}>
                {label}
            </Text>
            {payload.map((item: any) => (
                <Text
                    key={item.name}
                    c={item.color}
                    fw={500}
                    fz="sm">
                    {/* {item.name}: {item.value} */}
                    {item.name === 'presetActivity' ? 'Hoạt động cố định' : item.name === 'customActivity' && 'Hoạt động tùy chọn'}: {item.value}
                </Text>
            ))}
        </Paper>
    );
}

export default function MultiBarChart_TotalActivityByCategory() {
    const colorTheme = useMantineColorScheme()
    const barSizeResponsive = useMediaQuery('(min-width: 48em)') ? 42 : 18;

    return (
        <>
            <Group
            >
                <Text mb={"50"}>Biểu đồ theo dõi triển khai hoạt động theo điều</Text>
                <BarChart
                    h={300}
                    data={data}
                    dataKey="activity_category"
                    withLegend
                    legendProps={{ verticalAlign: 'bottom', height: 50 }}
                    series={[
                        { name: 'presetActivity', color: 'blue.6', label: 'Hoạt động cố định' },
                        { name: 'customActivity', color: 'yellow.8', label: 'Hoạt động tùy chọn' },
                    ]}
                    tooltipProps={{
                        content: ({ label, payload }) => <ChartTooltip label={label} payload={payload} />,
                    }}
                    yAxisLabel="Sô lượng hoạt động"
                    // maxBarWidth={36}
                    tickLine="y"
                    barProps={{
                        label: {
                            formatter: (value: number) =>
                                // formatCurrency2(value)
                                value
                            ,
                            position: 'top',
                            value: 'amount',
                            fill: colorTheme.colorScheme === 'dark' ? 'gray' : 'black',
                        }
                    }}
                    barChartProps={{ barSize: barSizeResponsive, barCategoryGap: 20, barGap: 1 }}
                />
            </Group>
        </>
    )
}