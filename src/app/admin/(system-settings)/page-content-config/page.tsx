"use client"
import { menuData } from "@/data/adminMenuData";
import { F_pageContentConfig } from "aq-fe-framework/modules-features";

export default function Page() {
    return (
        <F_pageContentConfig menuData={menuData} />
    )
}
