'use client'

import { service_standard } from '@/api/services/service_standard';
import MyNumberInput from '@/components/Inputs/NumberInput/MyNumberInput';
import MyTextArea from '@/components/Inputs/TextArea/MyTextArea';
import MyTextInput from '@/components/Inputs/TextInput/MyTextInput';
import { IStandard } from '@/interfaces/standard';
import { Grid } from '@mantine/core';
import { useForm } from '@mantine/form';
import { MyActionIconUpdate } from 'aq-fe-framework/components';
import { useMyReactQuery } from 'aq-fe-framework/hooks';
import { useEffect } from 'react';

export default function EvaluationScoreButtonUpdate({ values }: { values: IStandard }) {
    const { data: existingData = [] } = useMyReactQuery({
        queryKey: ["EvaluationScoreButtonUpdate_Create_Standard_GetAll"],
        axiosFn: () => service_standard.getAll(),
    });

    const form = useForm<IStandard>({
        initialValues: values,
        validate: {
            code: (value) => value ? null : 'Không được để trống',
            name: (value) => value ? null : 'Không được để trống',
            maxPoint: (value) => {
                if (value == null) return "Không được để trống";
                if (value < 0) return "Điểm tối đa không được âm";

                const otherTotal = existingData
                    .filter((item) => item.id !== values.id)
                    .reduce((sum, item) => sum + (item.maxPoint || 0), 0);

                if (otherTotal + value > 100) {
                    return `Tổng điểm vượt quá 100 (hiện tại: ${otherTotal}, cập nhật: ${value})`;
                }

                return null;
            }
        }
    });

    useEffect(() => {
        if (values) {
            form.setValues(values);
            form.resetDirty(values);
            form.clearErrors();
        }
    }, [values]);


    return (
        <MyActionIconUpdate
            modalSize={"60%"}
            form={form}
            onSubmit={async (values) => {
                 return await service_standard.update(values)
            }}
        >
            <MyTextInput disabled withAsterisk label='Mã' {...form.getInputProps("code")} />
            <MyTextArea withAsterisk label='Tên' {...form.getInputProps("name")} />
            <Grid>
                <Grid.Col span={4}>
                    <MyNumberInput min={0} max={100} withAsterisk label='Giới hạn điểm tối đa' {...form.getInputProps("maxPoint")} />
                </Grid.Col>
                <Grid.Col span={8}>
                    <MyTextInput label='Ghi chú' {...form.getInputProps("note")} />
                </Grid.Col>
            </Grid>
        </MyActionIconUpdate>
    )
}
