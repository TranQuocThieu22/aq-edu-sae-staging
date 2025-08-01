import { MyActionIconDelete } from "aq-fe-framework/components";

export default function ClassDelete({ classData, onDelete }: { classData: any; onDelete: (id: string) => void }) {
    return (
        <MyActionIconDelete
            contextData={classData.code}
            onSubmit={() => {
                onDelete(classData.id);
            }}
        />
    );
}
