import MyPageContent from "@/components/Layouts/PageContent/MyPageContent";
import SyncDataHistoryTable from "@/modules-features/admin/ModuleSystemSettings/SyncDataHistory/SyncDataHistoryTable";

export default function Page() {
    return (
        <MyPageContent>
            <SyncDataHistoryTable />
        </MyPageContent>
    )
}