'use client'

import { service_ranking } from '@/api/services/service_ranking';
import { BarChart } from '@mantine/charts';
import { useMyReactQuery } from 'aq-fe-framework/hooks';
import { IAccount } from 'aq-fe-framework/interfaces';
import { useEffect, useState } from 'react';

interface IChartData {
    "standard": string;
    "Tổng điểm lập kế hoạch": number;
    "Tổng điểm tham dự": number;
    "Điểm tối đa": number;
}

export default function ParticipationMonitoringCardChart({ student }: { student: IAccount }) {
    const data = useState<IChartData[]>([])

    const Q_StudentRankingInit = useMyReactQuery({
        queryKey: ["ParticipationMonitoringCardChart", student?.id],
        axiosFn: () => service_ranking.getStudentRankingInit({
            studentId: student?.id || 0,
            isPreview: true,
        }),
    });

    useEffect(() => {
        const updatedData = Q_StudentRankingInit.data?.activityStudentInfoViewModels.sort((a, b) => (a.standardId ?? 0) - (b.standardId ?? 0))?.map((item: any) => {
            return {
                "standard": `Điều ${item?.standardId}`,
                "Tổng điểm lập kế hoạch": item?.maxPoint,
                "Tổng điểm tham dự": item?.evidences?.filter((e: { isApply: boolean }) => e.isApply === true).reduce((sum: number, e: { point?: number }) => sum + (e.point || 0), 0),
                "Điểm tối đa": item?.standardMaxpoint,
            };
        });
        data[1](updatedData || []);
    }, [Q_StudentRankingInit.data, student?.id])

    if (data[0] === undefined) return null
    return (
        <BarChart
            w={'50%'}
            h={200}
            data={data[0]}
            dataKey="standard"
            withLegend
            series={[
                { name: "Tổng điểm lập kế hoạch", color: 'blue.3' },
                { name: "Tổng điểm tham dự", color: 'violet.3' },
                { name: "Điểm tối đa", color: 'yellow.3' },
            ]}
            tickLine="y"
        />
    );
}