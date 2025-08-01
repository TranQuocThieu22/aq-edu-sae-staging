"use client"
import { menuData } from "@/data/adminMenuData";
import ActivityPlanSelect from "@/shared/ActivityPlan/ActivityPlanSelect";
import { BasicAppShell, MyPageContent } from "aq-fe-framework/components";
import { ReactNode } from "react";
export default function Layout({ children }: { children?: ReactNode }) {
    // console.log(generateEnumFromPageList(getAllMenuWithPageId(menuData), '', 'pageId')); // gen enum cho backend
    return (
        <BasicAppShell
            menu={menuData}
            extraTopRight={<ActivityPlanSelect />}>
            <MyPageContent>
                {children}
            </MyPageContent>
        </BasicAppShell>
    )
}


