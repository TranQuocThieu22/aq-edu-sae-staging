'use client'

import { service_scoreTransform } from '@/api/services/service_scoreTransform';
import MyActionIconUpdate from '@/components/ActionIcons/ActionIconCRUD/MyActionIconUpdate';
import MyNumberInput from '@/components/Inputs/NumberInput/MyNumberInput';
import { useForm } from '@mantine/form';
import { useEffect, useState } from 'react';

export default function ScoreTransformUpdateButton({ values }: { values: IScoreTransform }) {

    const [fileData, setFileData] = useState<any[]>([]);

    const form = useForm<IScoreTransform>({
        initialValues: values,
        validate: {
        }
    });

    useEffect(() => {
        if (values) {
            form.setValues({
                ...values
            });
        }
    }, [values]);

    return (
        <MyActionIconUpdate modalSize={"40%"} form={form} onSubmit={async (values) => {
             return await service_scoreTransform.update(values)
        }}>
            <MyNumberInput label='Ngưỡng điểm học tập >=' {...form.getInputProps("averageScore")} />
            <MyNumberInput label='Điểm rèn luyện quy đổi' {...form.getInputProps("point")} />
        </MyActionIconUpdate>
    )
}