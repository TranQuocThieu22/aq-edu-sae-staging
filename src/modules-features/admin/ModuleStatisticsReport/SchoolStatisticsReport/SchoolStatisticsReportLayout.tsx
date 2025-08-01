'use client';
import { service_ranking } from "@/api/services/service_ranking";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import { Flex } from "@mantine/core";
import { MyFlexColumn } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import SchoolStatisticsReportResult from "./SchoolStatisticsReportResult";
import SchoolStatisticsReportTable from "./SchoolStatisticsReportTable";

export default function SchoolStatisticsReportLayout() {
    const querySchoolReport = useMyReactQuery({
        queryKey: ["SchoolStatisticsReportLayout_RankingSchoolReport"],
        axiosFn: () => service_ranking.getSchoolReport(),
    });

    if (querySchoolReport.isLoading) return <div>Loading...</div>;
    if (querySchoolReport.isError) return <div>Có lỗi xảy ra ....</div>;

    return (
        <MyFlexColumn>
            <MyFieldset
                title="Báo cáo tổng hợp kết quả đánh giá rèn luyện cấp Trường"
            >
                {querySchoolReport.data && (
                    <Flex w={'full'} direction={'column'}>
                        <SchoolStatisticsReportResult data={querySchoolReport.data.rateInfo} />
                        <SchoolStatisticsReportTable data={querySchoolReport.data.facultyReports} />
                    </Flex>
                )}
            </MyFieldset>
        </MyFlexColumn>
    );
}