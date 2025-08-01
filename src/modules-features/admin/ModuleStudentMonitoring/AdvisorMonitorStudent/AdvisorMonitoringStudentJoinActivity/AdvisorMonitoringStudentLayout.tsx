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

export default function AdvisorMonitoringStudentLayout() {
	const [classSelect, setClassSelect] = useState<number | null>(null);

	const activityPlanStore = useS_Shared_ActivityPlan();

	const query_classActivityPlan_findbyLecturer = useMyReactQuery({
		queryKey: ["AdvisorMonitoringStudentLayout_findBySubLecturer", activityPlanStore.state.ActivityPlan?.id],
		axiosFn: () => {
			return service_classActivityPlan.findBySubLecturer({
				activityPlanId: activityPlanStore.state.ActivityPlan?.id,
			})
		},
		options: {
			enabled: !!activityPlanStore.state.ActivityPlan?.id
		}
	})

	const queryStudentTrackingBySubLecturer = useMyReactQuery({
		queryKey: ["queryStudentTrackingBySubLecturer", classSelect],
		axiosFn: () => service_ranking.getStudentTrackingBySubLecturer(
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
			setClassSelect(query_classActivityPlan_findbyLecturer.data[0].id ?? null);
		}
	}, [query_classActivityPlan_findbyLecturer.data]);


	return (<>
		<MySelect
			w="30%"
			data={query_classActivityPlan_findbyLecturer.data?.map((item, index) => ({
				value: (item?.id ?? index).toString(),
				label: item?.name ?? "",
			})) ?? []}
			onChange={(value) => {
				setClassSelect(value ? parseInt(value) : null);
			}}
			value={classSelect ? String(classSelect) : null}
			label="Chọn lớp:"
			pb={10}
			clearable={false}
		/>
		{queryStudentTrackingBySubLecturer.isLoading && <Text fs={'md'} fw={500} mt={10}>Đang tải dữ liệu...</Text>}
		{queryStudentTrackingBySubLecturer.isError && <Text fs={'md'} fw={500} mt={10}>Có lỗi xảy ra</Text>}
		{queryStudentTrackingBySubLecturer.data && <StudentJoinActivityChartRanking data={queryStudentTrackingBySubLecturer.data} />}
		{queryStudentTrackingBySubLecturer.isLoading && <Text fs={'md'} fw={500} mt={10}>Đang tải dữ liệu...</Text>}
		{queryStudentTrackingBySubLecturer.isError && <Text fs={'md'} fw={500} mt={10}>Có lỗi xảy ra</Text>}
		{queryStudentTrackingBySubLecturer.data && <StudentJoinActivityChartRegister data={queryStudentTrackingBySubLecturer.data} />}
	</>
	);
}

