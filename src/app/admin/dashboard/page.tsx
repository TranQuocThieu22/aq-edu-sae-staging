'use client'
import AQStatCard2 from "@/modules-features/admin/ModuleAdminDashboard/AQStatCard2";
import CompositeChart_TotalInProgressActivityByType from "@/modules-features/admin/ModuleAdminDashboard/CompositeChart_TotalInProgressActivityByType";
import HBarChart_Top5LeastRegisteredActivity from "@/modules-features/admin/ModuleAdminDashboard/HBarChart_Top5LeastRegisteredActivity";
import HBarChart_Top5MostRegisteredActivity from "@/modules-features/admin/ModuleAdminDashboard/HBarChart_Top5MostRegisteredActivity";
import HBarChart_TotalStudentRankLevel5PerUnit from "@/modules-features/admin/ModuleAdminDashboard/HBarChart_TotalStudentRankLevel5PerUnit";
import HBarChart_TotalStudentRankLevel6PerUnit from "@/modules-features/admin/ModuleAdminDashboard/HBarChart_TotalStudentRankLevel6PerUnit";
import MultiBarChart_TotalActivityByCategory from "@/modules-features/admin/ModuleAdminDashboard/MultiBarChart_TotalActivityByCategory";
import { Piechart_PercentageOfLevelWhenRegister } from "@/modules-features/admin/ModuleAdminDashboard/Piechart_PercentageOfLevelWhenRegister";
import { Piechart_PercentageOfLevelWhenSubmit } from "@/modules-features/admin/ModuleAdminDashboard/Piechart_PercentageOfLevelWhenSubmit";
import SemesterProgressBar from "@/modules-features/admin/ModuleAdminDashboard/SemesterProgressBar";
import { Grid, Paper, ScrollArea, SimpleGrid } from "@mantine/core";
import { IconCalendar, IconCalendarStats, IconChecklist, IconUser } from "@tabler/icons-react";

export default function Page() {
    return (
        <>
            <SimpleGrid cols={{ base: 1, md: 2, lg: 2, xl: 4 }}>
                <AQStatCard2
                    title={"Tổng số sinh viên"}
                    value={"4532"}
                    // description={"So với tháng trước"}
                    icons={<IconUser opacity={"0.3"} style={{ width: '100%', height: '100%' }} stroke={1.5} />} />
                <AQStatCard2
                    title={"Hoạt động trong năm"}
                    value={"74"}
                    icons={<IconCalendarStats opacity={"0.3"} style={{ width: '100%', height: '100%' }} stroke={1.5} />} />
                <AQStatCard2
                    title={"Hoạt động trong học kỳ"}
                    value={"48"}
                    icons={<IconCalendar opacity={"0.3"} style={{ width: '100%', height: '100%' }} stroke={1.5} />} />
                <AQStatCard2
                    title={"Hoạt động đã triển khai"}
                    value={"32"}
                    icons={<IconChecklist opacity={"0.3"} style={{ width: '100%', height: '100%' }} stroke={1.5} />} />
            </SimpleGrid>

            <Grid >
                <Grid.Col
                    span={{ base: 12 }}
                >
                    <Paper mt={"md"} p={'24'} >
                        <SemesterProgressBar />
                    </Paper>
                </Grid.Col>
            </Grid>

            <Grid >
                <Grid.Col span={{ base: 12 }}>
                    <Paper mt={"md"} p={'24'} >
                        <MultiBarChart_TotalActivityByCategory
                        />
                    </Paper>
                </Grid.Col>
                <Grid.Col span={{ base: 12 }}>
                    <Paper mt={"md"} p={'24'}>
                        <CompositeChart_TotalInProgressActivityByType />
                    </Paper>
                </Grid.Col>
            </Grid>

            <Grid >
                <Grid.Col span={{ base: 12, lg: 6 }}>
                    <Paper mt={"md"} p={'24'} h={320}>
                        <Piechart_PercentageOfLevelWhenRegister />
                    </Paper>
                </Grid.Col>
                <Grid.Col span={{ base: 12, lg: 6 }}>
                    <Paper mt={"md"} p={'24'} h={320}>
                        <Piechart_PercentageOfLevelWhenSubmit />
                    </Paper>
                </Grid.Col>
            </Grid>

            <Grid >
                <Grid.Col span={{ base: 12, lg: 6 }}>
                    <Paper mt={"md"} p={'24'}>
                        <ScrollArea style={{ height: 400 }}>
                            <HBarChart_TotalStudentRankLevel5PerUnit />
                        </ScrollArea>
                    </Paper>
                </Grid.Col>
                <Grid.Col span={{ base: 12, lg: 6 }}>
                    <Paper mt={"md"} p={'24'}>
                        <ScrollArea style={{ height: 400 }}>
                            <HBarChart_TotalStudentRankLevel6PerUnit />
                        </ScrollArea>
                    </Paper>
                </Grid.Col>
            </Grid>

            <Grid >
                <Grid.Col span={{ base: 12 }}>
                    <Paper mt={"md"} p={'24'}>
                        <HBarChart_Top5MostRegisteredActivity />
                    </Paper>
                </Grid.Col>
                <Grid.Col span={{ base: 12 }}>
                    <Paper mt={"md"} p={'24'}>
                        <HBarChart_Top5LeastRegisteredActivity />
                    </Paper>
                </Grid.Col>
            </Grid>
        </>
    )
}
