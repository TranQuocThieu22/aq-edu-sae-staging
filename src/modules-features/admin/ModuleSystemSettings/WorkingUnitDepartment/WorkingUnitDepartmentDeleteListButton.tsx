import { service_department } from '@/api/services/service_department'
import { MyButtonDeleteList } from 'aq-fe-framework/components'
import { IBaseEntity } from "aq-fe-framework/interfaces"

export default function WorkingUnitDepartmentDeleteListButton({ values }: { values: IBaseEntity[] }) {
    return <MyButtonDeleteList
        contextData={values.map(item => item.code).join(", ")}
        onSubmit={() =>
            service_department.deleteList(values)
        }
    />
}