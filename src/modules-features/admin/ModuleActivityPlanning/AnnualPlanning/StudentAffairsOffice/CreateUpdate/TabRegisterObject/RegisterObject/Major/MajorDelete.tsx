import { MyActionIconDelete } from "aq-fe-framework/components";

export default function MajorDelete({ majorData, onDelete }: { majorData: any; onDelete: (id: string) => void }) {
    return (
        <MyActionIconDelete
            contextData={majorData.code}
            onSubmit={() => {
                onDelete(majorData.id);
            }}
        />
    );
}
