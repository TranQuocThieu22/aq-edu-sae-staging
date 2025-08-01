'use client'
import { service_scoreTransform } from "@/api/services/service_scoreTransform";
import MyActionIconDelete from "@/components/ActionIcons/ActionIconCRUD/MyActionIconDelete";


export default function ScoreTransformDeleteButton({ id }: { id: number }) {
    return <MyActionIconDelete onSubmit={async () => {
        return await service_scoreTransform.delete(id)
    }} />
}