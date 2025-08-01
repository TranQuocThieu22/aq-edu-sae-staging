import MyPageContent from "@/components/Layouts/PageContent/MyPageContent";
import SchoolEvaluationCouncilTable from "@/modules-features/admin/ModuleEvaluation/EvaluationCouncil/SchoolEvaluationCouncil/SchoolEvaluationCouncilTable";

export default function Page() {
    return (
        <MyPageContent>
            <SchoolEvaluationCouncilTable />
        </MyPageContent>
    )
}