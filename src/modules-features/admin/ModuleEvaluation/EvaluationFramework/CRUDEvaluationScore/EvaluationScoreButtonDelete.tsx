import { service_standard } from "@/api/services/service_standard"
import { MyActionIconDelete } from "aq-fe-framework/components"

export default function EvaluationScoreButtonDelete({ code, id }: {code:string, id: number }) {
    return (
        <MyActionIconDelete contextData={code} onSubmit={async () => await service_standard.delete(id)} />
    )
}
