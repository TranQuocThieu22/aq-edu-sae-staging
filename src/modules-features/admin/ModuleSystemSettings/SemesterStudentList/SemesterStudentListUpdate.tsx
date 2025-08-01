import { service_account } from "@/api/services/service_account";
import { service_studentActivityPlan } from "@/api/services/service_studentActivityPlan";
import { StudentActivityPlan } from "@/interfaces/StudentActivityPlan";
import useS_Shared_ActivityPlan from "@/shared/ActivityPlan/useS_Shared_ActivityPlan";
import { Grid, GridCol } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyActionIconUpdate, MyDateInput, MySelect, MyTextInput } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useState } from "react";

export default function SemesterStudentListUpdate({ values }: { values: StudentActivityPlan }) {
    const form = useForm({
        initialValues: {
            ...values,
            facultyCode: values.user?.facultyCode || '',
            majorsCode: values.user?.majorsCode || '',
            classCode: values.user?.classCode || '',
        }
    })
    const activityPlanStore = useS_Shared_ActivityPlan()
    const [subLecturerId, setSubLecturerId] = useState<number | null>(values?.subLecturerId ?? null);

    const Q_AdminAccount = useMyReactQuery({
        queryKey: ["Q_AdminAccount"],
        axiosFn: () => service_account.getAdminAccount({
            pageNumber: 1,
            pageSize: 100,
        })
    })

    const Q_StudentList = useMyReactQuery({
        queryKey: ["Q_StudentList_SemesterStudentListUpdate"],
        axiosFn: () => service_account.getStudentList({
            // pageNumber: 1,
            // pageSize: 100,
        })
    })

    return (
        <MyActionIconUpdate
            modalSize={"60%"}
            form={form}
            onSubmit={async () => {
                const res = await service_studentActivityPlan.update({
                    ...values,
                    activityPlanId: activityPlanStore.state.ActivityPlan?.id,
                    subLecturerId: subLecturerId ?? undefined
                })
                return res
            }}
            title="Chi tiết">
            <Grid columns={12}>
                <GridCol span={6}>
                    <MyTextInput
                        label="Mã sinh viên"
                        value={values?.user?.code ?? ''}
                        disabled
                    />
                    <MyTextInput
                        label="Họ tên"
                        value={values?.user?.fullName ?? ''}
                        disabled
                    />
                    <MyTextInput
                        label="Trạng thái"
                        disabled
                    // value={user?.isEnabled ? 'Hoạt động' : 'Không hoạt động'}
                    />
                    <MyTextInput
                        label="Tên lớp"
                        disabled
                        value={values?.user?.className ?? ''}
                    />
                    <MyTextInput
                        label="Tên ngành"
                        disabled
                        value={values?.user?.majorsName ?? ''}
                    />
                </GridCol>
                <GridCol span={6}>
                    <MyDateInput
                        disabled
                        label="Ngày sinh"
                        value={values?.user?.dateOfBirth ?? ''}
                    />
                    <MySelect
                        label="Giới tính"
                        disabled
                        value={values?.user?.gender?.toString() ?? ''}
                        data={[{ label: 'Nam', value: '1' }, { label: 'Nữ', value: '2' }]}
                    />
                    <MySelect
                        label="Mã cố vấn học tập"
                        data={Q_AdminAccount.data?.map((item) => ({
                            label: item.code ?? '',
                            value: item.id?.toString() ?? ''
                        })) || []}
                        defaultValue={subLecturerId?.toString() ?? ''}
                        onChange={(value) => { setSubLecturerId(Number(value)) }}
                    />
                    <MySelect
                        label="Mã giảng viên chủ nhiệm"
                        disabled
                        data={Q_AdminAccount.data?.map((item) => ({
                            label: item.code ?? '',
                            value: item.id?.toString() ?? ''
                        })) || []}
                    />
                    {/* <MyTextInput 
                         disabled
                         label="Mã khối"
                     {...form.getInputProps('facultyCode')}
                     />*/}
                    <MyTextInput
                        label="Mã khoa"
                        disabled
                        value={values?.user?.facultyCode ?? ''}
                    />
                </GridCol>
            </Grid>
        </MyActionIconUpdate>
    );
}