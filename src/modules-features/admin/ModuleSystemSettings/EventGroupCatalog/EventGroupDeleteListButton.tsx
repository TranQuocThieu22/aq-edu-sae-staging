import { service_eventGroup } from '@/api/services/service_eventGroup'
import { MyButtonDeleteList } from 'aq-fe-framework/components'
import { IBaseEntity } from "aq-fe-framework/interfaces"

export default function EventGroupDeleteListButton({ values }: { values: IBaseEntity[] }) {
    return <MyButtonDeleteList
        contextData={values.map(item => item.code).join(", ")}
        onSubmit={() =>
            service_eventGroup.deleteList(values)
        }
    />
}