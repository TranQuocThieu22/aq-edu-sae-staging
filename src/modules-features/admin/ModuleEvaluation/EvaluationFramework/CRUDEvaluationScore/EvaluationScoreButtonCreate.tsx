'use client'
import { service_standard } from '@/api/services/service_standard';
import MyNumberInput from '@/components/Inputs/NumberInput/MyNumberInput';
import MyTextArea from '@/components/Inputs/TextArea/MyTextArea';
import MyTextInput from '@/components/Inputs/TextInput/MyTextInput';
import { Grid } from '@mantine/core';
import { useForm } from '@mantine/form';
import { MyButtonCreate } from 'aq-fe-framework/components';
import { useMyReactQuery } from 'aq-fe-framework/hooks';
import { useStore_Permission } from 'aq-fe-framework/stores';



export default function EvaluationScoreButtonCreate
    () {
    const { data: existingData = [] } = useMyReactQuery({
        queryKey: ["EvaluationScoreButtonCreate_Create_Standard_GetAll"],
        axiosFn: () => service_standard.getAll(),
    });
    const permissionStore = useStore_Permission()


    const form = useForm<IEvaluationScoreViewModel>({
        initialValues: {
            id: 0,
            code: '',
            name: '',
            concurrencyStamp: "",
            isEnabled: true,
            minPoint: 0,
            maxPoint: 0,
            note: "",
            orderBy: null,
            events: [],
        },
        validate: {
            code: (value) => value ? null : 'Không được để trống',
            name: (value) => value ? null : 'Không được để trống',
            maxPoint: (value) => {
                if (value == null) return "Không được để trống";
                if (value < 0) return "Điểm tối đa không được âm";

                const currentTotal = existingData.reduce((sum, item) => sum + (item.maxPoint || 0), 0);
                if (currentTotal + value > 100) {
                    return `Tổng điểm vượt quá 100 (hiện tại: ${currentTotal}, thêm: ${value})`;
                }
                return null;
            }
        }
    });

    return (
        <MyButtonCreate
            modalSize={"60%"}
            form={form}
            // hidden={permissionStore.state.currentPermissionPage?.isCreate == false}
            onSubmit={async (values) => {
                return await service_standard.create(values)
            }}
            objectName='Khung điểm đánh giá'>
            <MyTextInput withAsterisk label='Mã' {...form.getInputProps("code")} />
            <MyTextArea withAsterisk label='Tên' {...form.getInputProps("name")} />
            <Grid>
                <Grid.Col span={4}>
                    <MyNumberInput
                        min={0}
                        max={100}
                        withAsterisk
                        label='Giới hạn điểm tối đa'
                        {...form.getInputProps("maxPoint")}
                    />
                </Grid.Col>
                <Grid.Col span={8}>
                    <MyTextInput label='Ghi chú' {...form.getInputProps("note")} />
                </Grid.Col>
            </Grid>
        </MyButtonCreate>
    )
}
