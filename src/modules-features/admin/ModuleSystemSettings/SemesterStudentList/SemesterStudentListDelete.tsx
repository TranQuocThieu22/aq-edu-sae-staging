import { service_studentActivityPlan } from "@/api/services/service_studentActivityPlan";
import useS_Shared_ActivityPlan from "@/shared/ActivityPlan/useS_Shared_ActivityPlan";
import { useQueryClient } from "@tanstack/react-query";
import { MyActionIconDelete } from "aq-fe-framework/components";

export default function SemesterStudentListDelete({ id, code }: { id: number, code: string }) {
    const queryClient = useQueryClient()
    const activityPlanStore = useS_Shared_ActivityPlan()
    return (
        <MyActionIconDelete
            onSubmit={async () => {
                const res = await service_studentActivityPlan.delete(id)
                queryClient.refetchQueries()
                return res
            }}
            contextData={code}
        />
    );
}