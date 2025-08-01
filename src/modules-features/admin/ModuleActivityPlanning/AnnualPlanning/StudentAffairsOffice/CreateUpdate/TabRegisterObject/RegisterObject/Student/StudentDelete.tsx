import { MyActionIconDelete } from "aq-fe-framework/components";

export default function StudentDelete({ student, onDelete }: { student: any; onDelete: (id: string) => void }) {
    return (
        <MyActionIconDelete
            contextData={student.code}
            onSubmit={() => {
                onDelete(student.id);
            }}
        />
    );
}
