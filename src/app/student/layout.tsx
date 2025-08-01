'use client'
import { menuData } from "@/data/adminMenuData";
import { studentMenuData } from "@/data/studentMenuData";
import ChatWithAIButton from "@/modules-features/student/ModuleChat/ChatWithAI/ChatWithAIButton";
import { BasicAppShell, MyPageContent } from "aq-fe-framework/components";
import { ReactNode } from "react";

function getMenuTitleByLink(link: string) {
    const title = menuData.find(item => item.link == link)?.label
    return title
}

export default function Layout({ children }: { children?: ReactNode }) {

    return <>
        <BasicAppShell isfilterMenuWithPermission={false} menu={studentMenuData}>
            <MyPageContent>
                {children}
            </MyPageContent>
            <ChatWithAIButton />
        </BasicAppShell>;
    </>
}



