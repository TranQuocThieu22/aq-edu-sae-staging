'use client'

import { service_department } from '@/api/services/service_department';
import { service_event } from '@/api/services/service_event';
import { service_standard } from '@/api/services/service_standard';
import MySelect from '@/components/Combobox/Select/MySelect';
import MyNumberInput from '@/components/Inputs/NumberInput/MyNumberInput';
import MyTextEditor from '@/components/Inputs/TextEditor/MyTextEditor';
import MyTextInput from '@/components/Inputs/TextInput/MyTextInput';
import { IEvent } from '@/interfaces/event';
import { Grid } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useDisclosure } from '@mantine/hooks';
import { MyActionIconUpdate } from 'aq-fe-framework/components';
import { useMyReactQuery } from 'aq-fe-framework/hooks';
import { useEffect, useState } from 'react';


export default function MandatoryActivityCatalogButtonUpdate({ values }: { values: IEvent }) {
    const disc = useDisclosure();
    const standardQuery = useMyReactQuery({
        queryKey: ["MandatoryActivityCatalogButtonUpdate_Standard_GetAll"],
        axiosFn: () => service_standard.getAll(),
        options: {
            enabled: disc[0],
        },
    });

    const departmentGetWorkingUnitQuery = useMyReactQuery({
        queryKey: ["getWorkingUnit"],
        axiosFn: () => service_department.getWorkingUnit(),
        options: {
            enabled: disc[0],
        },
    });

    const departmentOnlyQuery = useMyReactQuery({
        queryKey: ["getDepartmentOnly"],
        axiosFn: () => service_department.getDepartmentOnly(),
        options: {
            enabled: disc[0],
        },
    })

    const [fileData, setFileData] = useState<any[]>([]);

    const form = useForm({
        initialValues: {
            ...values,
            standardId: values.standardId ?? 0,
            host: values.host ?? 0,
            reviewdBy: values.reviewdBy ?? 0,
            completedBy: values.completedBy ?? 0,
        },
        validate: {
            code: (value) => value ? null : 'Không được để trống',
            name: (value) => value ? null : 'Không được để trống',
            maxPoint: (value) => {
                if (!value) {
                    return "Không được để trống"
                } else if (value < 0) {
                    return "Điểm tối đa không được âm"
                }
            },
            minPoint: (value) => {
                if (!value) {
                    return "Không được để trống"
                } else if (value < 0) {
                    return "Điểm tối thiểu không được âm"
                } else if (form.values.maxPoint && value > form.values.maxPoint) {
                    return "Điểm tối thiểu không được lớn hơn điểm tối đa"
                }
            }
        },

    });

    useEffect(() => {
        if (values) {
            form.setValues({
                ...values,
                host: values.host ?? 0,
                reviewdBy: values.reviewdBy ?? 0,
                completedBy: values.completedBy ?? 0,
                standardId: values.standardId ?? 0,
            });
        }
    }, [values]);


    return (
        <MyActionIconUpdate
            disclosure={disc}
            modalSize={"70vw"}
            form={form}
            onSubmit={async (values) => {
                const transformedValues = {
                    ...values,
                    maxPoint: Number(values.maxPoint),
                    minPoint: Number(values.minPoint),
                };
                return await service_event.update(transformedValues);
                // disc[1].close();
            }} >
            <Grid>
                <Grid.Col span={6} >
                    <MySelect
                        withAsterisk
                        error={form.errors.standardId}
                        label="Điều"
                        {...form.getInputProps("standardId")}
                        data={
                            standardQuery.isSuccess
                                ? standardQuery.data.map((reg: any) => ({
                                    value: reg.id.toString(),
                                    label: `${reg.code} - ${reg.name}`,
                                }))
                                : []
                        }
                        value={String(form.values.standardId ?? "")}
                        onChange={(value) => form.setFieldValue("standardId", parseInt(value?.toString() ?? ""))}
                    />


                </Grid.Col>
                <Grid.Col span={6} >
                    <MySelect label='Nguồn ghi nhận điểm' data={["Có tham gia hoạt động", "Kết quả học tập", "Xác minh file minh chứng"]} />
                </Grid.Col>
                <Grid.Col span={6} py={0}>
                    <MyTextInput
                        withAsterisk
                        disabled
                        error={form.errors.eventGroup}
                        label="Mã hoạt động"
                        {...form.getInputProps("code")}
                    />


                </Grid.Col>
                <Grid.Col span={12} >
                    <MyTextEditor error={form.errors.name as string | undefined}
                        label="Hoạt động cố định"
                        value={form.values.name}
                        onChange={(value: any) => form.setFieldValue("name", value)} />
                </Grid.Col>
                <Grid.Col span={4}>
                    <MySelect
                        error={form.errors.DepartmentOnly}
                        label="Đơn vị tổ chức"
                        {...form.getInputProps("host")}
                        data={departmentOnlyQuery.isSuccess
                            ? departmentOnlyQuery.data.map((reg: any) => ({
                                value: reg.id.toString(),
                                label: `${reg.code} - ${reg.name}`,
                            }))
                            : []
                        }
                        value={String(form.values.host ?? "")}
                        onChange={(value) => form.setFieldValue("host", parseInt(value?.toString() ?? ""))}
                    />
                </Grid.Col>
                <Grid.Col span={4}>
                    <MySelect
                        error={form.errors.WorkingUnit}
                        label="Đơn vị ghi nhận"
                        {...form.getInputProps("reviewdBy")}
                        data={departmentGetWorkingUnitQuery.isSuccess
                            ? departmentGetWorkingUnitQuery.data.map((reg: any) => ({
                                value: reg.id.toString(),
                                label: `${reg.code} - ${reg.name}`,
                            }))
                            : []
                        }
                        value={String(form.values.reviewdBy ?? "")}
                        onChange={(value) => form.setFieldValue("reviewdBy", parseInt(value?.toString() ?? ""))}

                    />
                </Grid.Col>
                <Grid.Col span={4}>
                    <MySelect
                        error={form.errors.WorkingUnit}
                        label="Đơn vị công nhận"
                        {...form.getInputProps("completedBy")}
                        data={departmentGetWorkingUnitQuery.isSuccess
                            ? departmentGetWorkingUnitQuery.data.map((reg: any) => ({
                                value: reg.id.toString(),
                                label: `${reg.code} - ${reg.name}`,
                            }))
                            : []
                        }
                        value={String(form.values.completedBy ?? "")}
                        onChange={(value) => form.setFieldValue("completedBy", parseInt(value?.toString() ?? ""))}
                    />
                </Grid.Col>
                <Grid.Col span={4}>
                    <MyNumberInput
                        label='Điểm tối thiểu'
                        {...form.getInputProps("minPoint")}
                        min={0}
                    />
                </Grid.Col>
                <Grid.Col span={4}>
                    <MyNumberInput
                        label='Điểm tối đa'
                        {...form.getInputProps("maxPoint")}
                        min={0}
                    />
                </Grid.Col>
            </Grid>

        </MyActionIconUpdate >
    )
}
