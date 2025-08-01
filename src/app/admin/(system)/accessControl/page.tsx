"use client"
import { menuData } from "@/data/adminMenuData";
import { Feat_accessControl } from "aq-fe-framework/modules-features";

export default function Page() {
    return (
        <Feat_accessControl menuData={menuData} />
    )
}
