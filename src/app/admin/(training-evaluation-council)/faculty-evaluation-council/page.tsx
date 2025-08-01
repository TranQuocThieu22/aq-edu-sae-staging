'use client';
import MyPageContent from "@/components/Layouts/PageContent/MyPageContent";
import FacultyEvaluationCouncilLayout from "@/modules-features/admin/ModuleEvaluation/EvaluationCouncil/FacultyEvaluationCouncil/FacultyEvaluationCouncilLayout";

export default function Page() {
    return (
        <MyPageContent>
            <FacultyEvaluationCouncilLayout />
        </MyPageContent>
    )
}