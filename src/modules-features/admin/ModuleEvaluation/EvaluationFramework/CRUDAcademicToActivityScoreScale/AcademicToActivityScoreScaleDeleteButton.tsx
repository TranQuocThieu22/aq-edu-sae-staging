import { MyActionIconDelete } from "aq-fe-framework/components";

export default function AcademicToActivityScoreScaleDeleteButton({ id, code }: { id: number, code: number }) {
    return (
        <MyActionIconDelete contextData={code.toString()} onSubmit={() => { }}></MyActionIconDelete>
    );
}