'use client'
import { service_scoreTransform } from '@/api/services/service_scoreTransform';
import MyButtonCreate from '@/components/Buttons/ButtonCRUD/MyButtonCreate';
import MyNumberInput from '@/components/Inputs/NumberInput/MyNumberInput';
import { useForm } from '@mantine/form';
import { IScoreTransformViewModel } from './interfaces/IScoreTransformViewModel';

export default function ScoreTransformCreateButton() {
    const form = useForm<IScoreTransformViewModel>({
        initialValues: {
            averageScore: 0,
            point: 0,
            code: "",
            name: "",
            isEnabled: true
        },
        validate: {

        }
    });


    return (
        <MyButtonCreate modalSize={"40%"} form={form} onSubmit={async (values) => {
            return await service_scoreTransform.create(values)
        }} objectName='thang đo điểm học tập và quy đổi điểm rèn luyện'>
            <MyNumberInput label='Ngưỡng điểm học tập >=' {...form.getInputProps("averageScore")} />
            <MyNumberInput label='Điểm rèn luyện quy đổi' {...form.getInputProps("point")} />
        </MyButtonCreate>
    )
}
