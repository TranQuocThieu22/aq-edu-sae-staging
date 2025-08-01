import MyButtonCreate from "@/components/Buttons/ButtonCRUD/MyButtonCreate";
import { Group } from '@mantine/core';
import { useForm } from "@mantine/form";
import { MyNumberInput } from "aq-fe-framework/components";
import { IAcademicToActivityScoreScale } from "./Interfaces/IAcademicToActivityScoreScale";

export default function AcademicToActivityScoreScaleCreateButton() {
    const form = useForm<IAcademicToActivityScoreScale>({
        validate: {
            nguongDiemHocTapLonHonBang: (value) => value != null ? null : "Ngưỡng điểm học tập không được để trống",
            diemRenLuyenQuyDoi: (value) => value != null ? null : "Điểm rèn luyện quy đổi không được để trống",
        }
    });

    return (
        <Group>
            <MyButtonCreate
                title="Thang đo điểm học tập và quy đổi điểm rèn luyện"
                onSubmit={(form) => { }}
                form={form}
            >
                <MyNumberInput min={0} label="Ngưỡng điểm học tập >= " {...form.getInputProps("nguongDiemHocTapLonHonBang")} />
                <MyNumberInput min={0} label="Điểm rèn luyện quy đổi" {...form.getInputProps("diemRenLuyenQuyDoi")} />
            </MyButtonCreate>
        </Group >
    );
}