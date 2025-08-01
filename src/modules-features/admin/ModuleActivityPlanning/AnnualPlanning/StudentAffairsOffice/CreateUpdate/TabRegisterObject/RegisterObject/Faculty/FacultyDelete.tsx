import { MyActionIconDelete } from "aq-fe-framework/components";

export default function FacultyDelete({ facultyData, onDelete }: { facultyData: any; onDelete: (id: string) => void }) {
    return (
        <MyActionIconDelete
            contextData={facultyData.code}
            onSubmit={() => {
                onDelete(facultyData.id);
            }}
        />
    );
}
