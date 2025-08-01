"use client"

import { service_eventGroup } from "@/api/services/service_eventGroup";
import { MyActionIconDelete } from "aq-fe-framework/components";

export default function EventGroupDeleteButton({ code, id }: { code: string; id: number }) {
  return (
    <MyActionIconDelete
      onSubmit={async () =>
        await service_eventGroup.delete(id)
      }
      contextData={code}
    />
  );
}
