'use client'
import { service_faculty } from "@/api/services/service_faculty";
import { service_ranking } from "@/api/services/service_ranking";
import { Flex, Text } from "@mantine/core";
import { MyFieldset, MyFlexColumn, MySelect } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { useEffect, useState } from "react";
import FacultyStatisticsReportResult from "./FacultyStatisticsReportResult";
import FacultyStatisticsReportTable from "./FacultyStatisticsReportTable";

export default function FacultyStatisticsReportLayout() {
    const permissionStore = useStore_Permission()

    const Q_Faculty = useMyReactQuery({
        queryKey: ["faculty"],
        axiosFn: () => service_faculty.getAll()
    })
    const facultyState = useState<number | null>(null);

    useEffect(() => {
        if (Q_Faculty.data && Q_Faculty.data[0]?.id) {
            facultyState[1](Q_Faculty.data[0].id);
        }
    }, [Q_Faculty.data])

    const Q_Student_Faculty = useMyReactQuery({
        queryKey: ["FacultyStatisticsReportLayout_ReportByFaculty", facultyState[0] || 1],
        axiosFn: () => service_ranking.getReportByFaculty({
            facultyId: facultyState[0] || 1,
            pageSize: 10,
            pageNumber: 1,
        }),
    });

    return (
        <MyFlexColumn>
            <MyFieldset
                title="Báo cáo tổng hợp kết quả đánh giá rèn luyện cấp Khoa"
            >
                {Q_Faculty.data && <MySelect
                    label="Khoa"
                    data={Q_Faculty.data?.filter((item) => item.name !== undefined && item.name !== "Toàn Trường")
                        .map((item) => ({
                            value: String(item.id),
                            label: `${item.code} - ${item.name}`
                        })) || []}
                    placeholder="Chọn Khoa"
                    searchable={true}
                    maxDropdownHeight={400}
                    w={300}
                    clearable={false}
                    value={facultyState[0] ? String(facultyState[0]) : undefined}
                    onChange={(value) => value && facultyState[1](Number(value))}
                />}
                {Q_Student_Faculty.isLoading && <Text fs={'md'} fw={500} mt={10}>Đang tải dữ liệu...</Text>}
                {Q_Student_Faculty.isError && <Text fs={'md'} fw={500} mt={10}>Có lỗi xảy ra</Text>}
                {Q_Student_Faculty.data &&
                    <Flex w={'full'} direction={'column'} gap={10}>
                        <FacultyStatisticsReportResult data={Q_Student_Faculty.data.rateInfo} />
                        <FacultyStatisticsReportTable data={Q_Student_Faculty.data.facultyReportDetails} />
                    </Flex>
                }
            </MyFieldset>
        </MyFlexColumn>
    );
}