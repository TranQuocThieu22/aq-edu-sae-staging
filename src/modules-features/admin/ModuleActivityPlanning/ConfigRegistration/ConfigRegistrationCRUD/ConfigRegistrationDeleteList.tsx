import { service_classActivityPlan } from "@/api/services/service_classActivityPlan";
import { MyButtonDeleteList } from "aq-fe-framework/components";

export default function ConfigRegistrationDeleteList({ data }: { data: any }) {
  return (
    <MyButtonDeleteList onSubmit={() => {
      service_classActivityPlan.deleteList(data.map((item: any) => item.id))
    }} contextData={data.map((item: any) => item.class?.code || item.class?.name).join(", ")} />
  );
}