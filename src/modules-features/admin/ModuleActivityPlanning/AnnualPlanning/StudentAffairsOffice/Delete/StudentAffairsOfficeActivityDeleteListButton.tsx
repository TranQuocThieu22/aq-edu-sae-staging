import { service_event } from "@/api/services/service_event";
import { MyButtonDeleteList } from "aq-fe-framework/components";

export default function StudentAffairsOfficeActivityDeleteListButton({
  values,
}: {
  values: any;
}) {
  return (
    <MyButtonDeleteList
      disabled={values.length === 0}
      contextData={values.map((item: any) => item.code).join(", ")}
      onSubmit={() => service_event.deleteList(values)}
    />
  );
}
