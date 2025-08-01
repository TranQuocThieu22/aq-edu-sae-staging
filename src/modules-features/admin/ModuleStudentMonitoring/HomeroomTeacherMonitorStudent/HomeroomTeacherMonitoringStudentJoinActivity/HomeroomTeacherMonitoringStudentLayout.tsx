'use client';

import { service_classActivityPlan } from "@/api/services/service_classActivityPlan";
import { service_ranking } from "@/api/services/service_ranking";
import MySelect from "@/components/Combobox/Select/MySelect";
import useS_Shared_ActivityPlan from "@/shared/ActivityPlan/useS_Shared_ActivityPlan";
import { Text } from "@mantine/core";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useEffect, useState } from "react";
import StudentJoinActivityChartRanking from "./StudentJoinActivityChartRanking";
import StudentJoinActivityChartRegister from "./StudentJoinActivityChartRegister";


export default function HomeroomTeacherMonitoringStudentLayout() {
	const [classSelect, setClassSelect] = useState<number | null>(null);

	const activityPlanStore = useS_Shared_ActivityPlan();

	const query_classActivityPlan_findbyLecturer = useMyReactQuery({
		queryKey: ["query_classActivityPlan_findbyLecturer", activityPlanStore.state.ActivityPlan?.id],
		axiosFn: () => service_classActivityPlan.findByLecturer({
			activityPlanId: activityPlanStore.state.ActivityPlan?.id ?? 0,
			cols: "Class",
		}),
	});

	const queryStudentTrackingByLecturer = useMyReactQuery({
		queryKey: ["queryStudentTrackingByLecturer", classSelect],
		axiosFn: () => service_ranking.getStudentTrackingByLecturer(
			{
				classid: classSelect || 0,
			},
		),
		options: {
			enabled: !!classSelect,
		}
	});

	useEffect(() => {
		if (query_classActivityPlan_findbyLecturer.data && query_classActivityPlan_findbyLecturer.data.length > 0) {
			setClassSelect(query_classActivityPlan_findbyLecturer.data[0].classId ?? null);
		}
	}, [query_classActivityPlan_findbyLecturer.data]);

	return (<>
		<MySelect
			w="30%"
			data={query_classActivityPlan_findbyLecturer.data?.map((item, index) => ({
				value: (item.class?.id ?? index).toString(),
				label: item.class?.name ?? "",
			})) ?? []}
			onChange={(value) => {
				setClassSelect(value ? parseInt(value) : null);
			}}
			value={classSelect ? String(classSelect) : null}
			label="Chọn lớp:"
			pb={10}
			clearable={false}
		/>
		{queryStudentTrackingByLecturer.isLoading && <Text fs={'md'} fw={500} mt={10}>Đang tải dữ liệu...</Text>}
		{queryStudentTrackingByLecturer.isError && <Text fs={'md'} fw={500} mt={10}>Có lỗi xảy ra</Text>}
		{queryStudentTrackingByLecturer.data && <StudentJoinActivityChartRanking data={queryStudentTrackingByLecturer.data} />}
		{queryStudentTrackingByLecturer.isLoading && <Text fs={'md'} fw={500} mt={10}>Đang tải dữ liệu...</Text>}
		{queryStudentTrackingByLecturer.isError && <Text fs={'md'} fw={500} mt={10}>Có lỗi xảy ra</Text>}
		{queryStudentTrackingByLecturer.data && <StudentJoinActivityChartRegister data={queryStudentTrackingByLecturer.data} />}
	</>
	);
}
