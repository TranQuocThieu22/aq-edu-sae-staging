"use client"
import { menuData } from '@/data/adminMenuData'
import { Feat_accessControlLevel } from 'aq-fe-framework/modules-features'

export default function Page() {
    return (
        <Feat_accessControlLevel menuData={menuData} />
    )
}
