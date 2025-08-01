'use client'
import { service_department } from '@/api/services/service_department';
import { service_event } from '@/api/services/service_event';
import { service_eventGroup } from '@/api/services/service_eventGroup';
import { service_standard } from '@/api/services/service_standard';
import MySelect from '@/components/Combobox/Select/MySelect';
import MyNumberInput from '@/components/Inputs/NumberInput/MyNumberInput';
import MyTextEditor from '@/components/Inputs/TextEditor/MyTextEditor';
import { IEvent } from '@/interfaces/event';
import { Grid } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useDisclosure } from '@mantine/hooks';
import { MyButtonCreate } from 'aq-fe-framework/components';
import { useMyReactQuery } from 'aq-fe-framework/hooks';
import { useEffect } from 'react';


export default function MandatoryActivityCatalogButtonCreate() {
    const disc = useDisclosure();

    const eventGroupQuery = useMyReactQuery({
        queryKey: ["eventGroupGetAll"],
        axiosFn: () => service_eventGroup.getAll(),
        options: {
            enabled: disc[0],
        },
    });

    const standardQuery = useMyReactQuery({
        queryKey: ["F_xawveu4zfc_Create_Standard_GetAll"],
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
    })

    const departmentOnlyQuery = useMyReactQuery({
        queryKey: ["getDepartmentOnly"],
        axiosFn: () => service_department.getDepartmentOnly(),
        options: {
            enabled: disc[0],
        },
    })

    const form = useForm<IEvent>({
        initialValues: {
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
        if (eventGroupQuery.isSuccess && eventGroupQuery.data.length > 0) {
            const first = eventGroupQuery.data[0];
            const defaultCode = `${first.code}${first.eventNumber}`;

            form.setValues((prev) => ({
                ...prev,
                code: defaultCode,
                eventGroupId: first.id,
            }));
        }
    }, [eventGroupQuery.data]);
    useEffect(() => {
        if (
            eventGroupQuery.isSuccess &&
            eventGroupQuery.data.length > 0 &&
            form.values.code === ""
        ) {
            const defaultCode = `${eventGroupQuery.data[0].code}${eventGroupQuery.data[0].eventNumber}`;
            form.setFieldValue("code", defaultCode);
        }
    }, [eventGroupQuery.isSuccess]);

    return (
        <MyButtonCreate disclosure={disc}
            modalSize={"70vw"}
            form={form}
            onSubmit={async (values) => {
                return await service_event.createEventRequired(values);
                // disc[1].close();
            }}
            objectName='Hoạt động cố định' >
            <Grid>
                <Grid.Col span={6}>
                    <MySelect
                        error={form.errors.Standard}
                        label="Điều"
                        data={standardQuery.isSuccess
                            ? standardQuery.data.map((reg: any) => ({
                                value: reg.id.toString(),
                                label: `${reg.code} - ${reg.name}`,
                            }))
                            : []
                        }
                        onChange={(value) => form.setFieldValue("standardId", parseInt(value ? value : "0"))}
                    />
                </Grid.Col>
                <Grid.Col span={6}>
                    <MySelect label='Nguồn ghi nhận điểm' data={["Có tham gia hoạt động", "Kết quả học tập", "Xác minh file minh chứng"]} />
                </Grid.Col>
                <Grid.Col span={6}>
                    <MySelect
                        disabled
                        error={form.errors.eventGroup}
                        label="Mã hoạt động"
                        value={eventGroupQuery.isSuccess &&
                            eventGroupQuery.data.length > 0 ? `${eventGroupQuery.data[0].code}${eventGroupQuery.data[0].eventNumber}` : undefined}
                        data={
                            eventGroupQuery.isSuccess
                                ? eventGroupQuery.data.map((item: any) => {
                                    const value = `${item.code}${item.eventNumber}`;
                                    return {
                                        value: value,
                                        label: value,
                                    };
                                })
                                : []
                        }
                        onChange={(value) => form.setFieldValue("code", value ?? "")}
                    />


                </Grid.Col>
                <Grid.Col span={12}>
                    <MyTextEditor error={form.errors.name as string | undefined}
                        label="Hoạt động cố định"
                        value={form.values.name}
                        onChange={(value: any) => form.setFieldValue("name", value)} />
                </Grid.Col>
                <Grid.Col span={4}>
                    <MySelect

                        error={form.errors.DepartmentOnly}
                        label="Đơn vị tổ chức"
                        data={departmentOnlyQuery.isSuccess
                            ? departmentOnlyQuery.data.map((reg: any) => ({
                                value: reg.id.toString(),
                                label: `${reg.code} - ${reg.name}`,
                            }))
                            : []
                        }
                        onChange={(value) => form.setFieldValue("host", parseInt(value ? value : "0"))}
                    />
                </Grid.Col>
                <Grid.Col span={4}>
                    <MySelect

                        error={form.errors.WorkingUnit}
                        label="Đơn vị ghi nhận"
                        data={departmentGetWorkingUnitQuery.isSuccess
                            ? departmentGetWorkingUnitQuery.data.map((reg: any) => ({
                                value: reg.id.toString(),
                                label: `${reg.code} - ${reg.name}`,
                            }))
                            : []
                        }
                        onChange={(value) => form.setFieldValue("reviewdBy", parseInt(value ? value : "0"))}
                    />
                </Grid.Col>
                <Grid.Col span={4}>
                    <MySelect

                        error={form.errors.WorkingUnit}
                        label="Đơn vị công nhận"
                        data={departmentGetWorkingUnitQuery.isSuccess
                            ? departmentGetWorkingUnitQuery.data.map((reg: any) => ({
                                value: reg.id.toString(),
                                label: `${reg.code} - ${reg.name}`,
                            }))
                            : []
                        }
                        onChange={(value) => form.setFieldValue("completedBy", parseInt(value ? value : "0"))}
                    />
                </Grid.Col>
                <Grid.Col span={4}>
                    <MyNumberInput
                        label='Điểm tối thiểu'
                        min={0}
                        {...form.getInputProps("minPoint")}
                        onChange={(value) => form.setFieldValue("minPoint", Number(value))}
                    />
                </Grid.Col>
                <Grid.Col span={4}>
                    <MyNumberInput
                        label='Điểm tối đa'
                        min={0}
                        {...form.getInputProps("maxPoint")}
                        onChange={(value) => form.setFieldValue("maxPoint", Number(value))}
                    />
                </Grid.Col>
            </Grid>

        </MyButtonCreate >
    );
}

