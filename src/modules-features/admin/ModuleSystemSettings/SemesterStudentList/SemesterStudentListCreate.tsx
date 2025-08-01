import { service_account } from "@/api/services/service_account";
import { service_studentActivityPlan } from "@/api/services/service_studentActivityPlan";
import { IAccount, IStudentList } from "@/interfaces/account";
import useS_Shared_ActivityPlan from "@/shared/ActivityPlan/useS_Shared_ActivityPlan";
import { Grid, GridCol, Skeleton } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyButtonCreate, MyDateInput, MySelect, MyTextInput } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useState } from "react";

export default function SemesterStudentListCreate() {
    const form = useForm<IStudentList>({
        validate: {
            code: (value) => value === '' ? 'Mã sinh viên không được để trống' : null,
            fullName: (value) => value === '' ? 'Họ tên không được để trống' : null,
            classCode: (value) => value === '' ? 'Mã lớp không được để trống' : null,
            majorsCode: (value) => value === '' ? 'Mã ngành không được để trống' : null,
            facultyCode: (value) => value === '' ? 'Mã khoa không được để trống' : null,
        }
    })

    const activityPlanStore = useS_Shared_ActivityPlan()

    const [user, setUser] = useState<IStudentList | null>(null);
    const [subLecturer, setSubLecturer] = useState<IAccount | null>(null);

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
            // params: `?pageNumber=1&pageSize=10`
        })
    })

    return (
        <MyButtonCreate
            modalSize={"60%"}
            form={form}
            onSubmit={async () => {
                const res = await service_studentActivityPlan.create({
                    activityPlanId: activityPlanStore.state.ActivityPlan?.id,
                    userId: user?.id,
                    subLecturerId: subLecturer?.id
                })
                setUser(null)
                return res
            }}
            title="Thêm mới">
            <Grid columns={12}>
                <GridCol span={6}>
                    {Q_StudentList?.isLoading ? <Skeleton height={'40px'} /> : <MySelect
                        label="Mã sinh viên"
                        data={Q_StudentList.data?.map((item) => ({
                            label: item.code ?? '',
                            value: item.code ?? ''
                        })) || []}
                        value={user?.code ?? ''}
                        onChange={(value) => {
                            const user = Q_StudentList.data?.find((item) => item.code === value);
                            if (user) {
                                setUser(user);
                            } else {
                                setUser(null);
                            }
                        }}
                    />}
                    <MyTextInput
                        label="Họ tên"
                        value={user?.fullName ?? ''}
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
                        value={user?.className ?? ''}
                    />
                    <MyTextInput
                        label="Tên ngành"
                        disabled
                        value={user?.majorsName ?? ''}
                    />
                </GridCol>
                <GridCol span={6}>
                    <MyDateInput
                        disabled
                        label="Ngày sinh"
                        value={user?.dateOfBirth ?? ''}
                    />
                    <MySelect
                        label="Giới tính"
                        disabled
                        value={user?.gender?.toString() ?? ''}
                        data={[{ label: 'Nam', value: '1' }, { label: 'Nữ', value: '2' }]}
                    />
                    <MySelect
                        label="Mã cố vấn học tập"
                        data={Q_AdminAccount.data?.map((item) => ({
                            label: item.code ?? '',
                            value: item.id?.toString() ?? ''
                        })) || []}
                        onChange={(value) => {
                            const subLecturer = Q_AdminAccount.data?.find((item) => item.id?.toString() === value);
                            if (subLecturer) {
                                setSubLecturer(subLecturer);
                            } else {
                                setSubLecturer(null);
                            }
                        }}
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
                        value={user?.facultyCode ?? ''}
                    />
                </GridCol>
            </Grid>
        </MyButtonCreate>
    );
}