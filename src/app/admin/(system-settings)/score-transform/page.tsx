'use client'
import MyPageContent from "@/components/Layouts/PageContent/MyPageContent";
import ScoreTransformTable from "@/modules-features/admin/ModuleAcademicScore/ScoreTransform/ScoreTransformTable";

export default function Page() {
    return (
        <MyPageContent>
                <ScoreTransformTable />
        </MyPageContent>
    )
}
