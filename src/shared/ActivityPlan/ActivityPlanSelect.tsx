
import { service_activityPlan } from "@/api/services/service_activityPlan";
import { IActivityPlan } from "@/interfaces/activityPlan";
import { Select, Tooltip } from "@mantine/core";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useEffect } from "react";
import useS_Shared_ActivityPlan from "./useS_Shared_ActivityPlan";

export default function ActivityPlanSelect() {
    const activityPlanStore = useS_Shared_ActivityPlan()

    const activityPlanQuery = useMyReactQuery({
        queryKey: ['activityPlanQuery'],
        axiosFn: () => service_activityPlan.getActivityPlans(),
    })

    useEffect(() => {
        if (!activityPlanQuery.data) return
        if (activityPlanQuery.data && !activityPlanStore.state.ActivityPlan?.id) {
            activityPlanStore.setState({ ActivityPlan: activityPlanQuery.data[0] });
        }
    }, [activityPlanQuery.data, activityPlanStore.state.ActivityPlan?.id, activityPlanStore]);

    const handleActivityPlanChange = (value: string | null) => {
        if (value) {
            const selectedActivityPlan = activityPlanQuery.data?.find(
                (ActivityPlan: IActivityPlan) => String(ActivityPlan.id) === value
            );

            if (selectedActivityPlan) {
                activityPlanStore.setState({ ActivityPlan: selectedActivityPlan });
            }
        } else {
            activityPlanStore.setState({ ActivityPlan: undefined });
        }
    };

    return (
        <>
            {/* <Text>Năm học học kỳ</Text> */}
            <Tooltip label="Năm học học kỳ">
                <Select
                    w={"250"}
                    data={
                        (activityPlanQuery.data || []).map((ActivityPlan: IActivityPlan) => ({
                            label: ActivityPlan.name ?? '',
                            value: String(ActivityPlan.id)
                        }))
                    }

                    value={activityPlanStore.state.ActivityPlan?.id ? String(activityPlanStore.state.ActivityPlan.id) : null}
                    onChange={handleActivityPlanChange}
                    placeholder="Chọn năm học học kỳ"
                    clearable={false}
                />
            </Tooltip>
        </>
    )
}