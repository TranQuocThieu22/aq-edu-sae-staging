'use client';

import MySelect from "@/components/Combobox/Select/MySelect";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import { IStudentTracking } from "@/interfaces/ranking";
import { PieChart } from '@mantine/charts';
import { Box, Group, Stack, Text } from "@mantine/core";

export default function StudentJoinActivityChartRanking({ data }: { data: IStudentTracking }) {
  const pieChartDangKyData = (data?.rateInfo ?? []).map((item) => ({
    name: item?.rateName ?? 'Unknown',
    value: item?.count ?? 0,
  }));
  const totalValue = pieChartDangKyData.reduce((acc, item) => acc + item.value, 0);
  const pieChartColorData = [
    'rgb(76, 175, 80)',
    'rgb(42, 84, 161)',
    'rgb(52, 179, 231)',
    'rgb(254, 207, 22)',
    'rgb(246, 164, 23)',
    'rgb(235, 95, 26)',
  ];

  return (<>
    <MyFieldset title="Bảng thống kê tỷ lệ xếp loại">
      <Group pb={20}>
        <MySelect
          defaultValue={typeStatisticSelectData[0]}
          data={typeStatisticSelectData}
          label="Chọn loại dữ liệu thống kê:"
          clearable={false}
          onChange={(value) => { }}
        />
      </Group>
      <Group gap="xl" grow pb={50} pt={20}>
        {totalValue === 0 ? (
          <Group gap="xl" grow pb={50} pt={20} justify="center" align="center">
            <Box
              maw={300}
              mah={300}
              style={{
                width: 300,
                height: 300,
                borderRadius: '50%',
                backgroundColor: '#f0f0f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#999',
                fontSize: '1rem',
              }}
            >
            </Box>
          </Group>
        ) : (
          <Group gap="xl" grow pb={50} pt={20}>
            <PieChart
              data={pieChartDangKyData?.map((item, index) => ({
                ...item,
                name: item.name || 'Unknown',
                color: pieChartColorData[index],
              }))}
              withTooltip
              strokeWidth={0.2}
              tooltipDataSource="segment"
              size={300}
              startAngle={90}
              endAngle={-270}
            />
          </Group>
        )}
        <Stack>
          <Text fw={500}>Diễn giải:</Text>
          {pieChartDangKyData.map((item, index) => (
            <Text ml={15} key={item.name} size="sm">
              <Text
                style={{
                  display: 'inline-block',
                  width: 10,
                  height: 10,
                  backgroundColor: pieChartColorData[index],
                  marginRight: 6,
                  borderRadius: '100%',
                }}
                span
              />
              {item.name}: {((item.value / (data?.totalCount ?? 1)) * 100).toFixed(1)}% ({item.value})
            </Text>
          ))}
        </Stack>
      </Group>
    </MyFieldset>
  </>
  );
}


const typeStatisticSelectData = ["Đăng ký", "Ghi nhận", "Công nhận"];



