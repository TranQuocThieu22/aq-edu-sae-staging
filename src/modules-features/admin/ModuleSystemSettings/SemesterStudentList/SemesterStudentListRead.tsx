'use client'
import { service_studentActivityPlan } from '@/api/services/service_studentActivityPlan';
import { StudentActivityPlan } from '@/interfaces/StudentActivityPlan';
import useS_Shared_ActivityPlan from '@/shared/ActivityPlan/useS_Shared_ActivityPlan';
import { utils_date_DateToDDMMYYYString } from '@/utils/date';
import { Skeleton } from '@mantine/core';
import { useForm } from '@mantine/form';
import { AQButtonCreateByImportFile, AQButtonExportData, MyButton, MyButtonDeleteList, MyCenterFull, MyDataTable, MyFieldset } from "aq-fe-framework/components";
import { useMyReactQuery } from 'aq-fe-framework/hooks';
import { useStore_Permission } from 'aq-fe-framework/stores';
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import SemesterStudentListCreate from "./SemesterStudentListCreate";
import SemesterStudentListDelete from './SemesterStudentListDelete';
import SemesterStudentListUpdate from './SemesterStudentListUpdate';

export default function SemesterStudentListRead() {
    const [importData, setImportData] = useState(false);
    const form_multiple = useForm<any>({
        initialValues: {
            importedData: []
        },
    });

    const activityPlanStore = useS_Shared_ActivityPlan()
    const storePermission = useStore_Permission()

    const exportConfig = {
        fields: [],
    };

    const Q_StudentList = useMyReactQuery({
        queryKey: ["service_studentActivityPlan", activityPlanStore.state.ActivityPlan?.id],
        axiosFn: async () => {
            return await service_studentActivityPlan.findbyActivityPlan({
                activityPlanId: activityPlanStore.state.ActivityPlan?.id
            })
        }
    })

    const columns = useMemo<MRT_ColumnDef<StudentActivityPlan>[]>(() => [
        {
            accessorKey: 'user.code',
            header: 'Mã sinh viên',
            size: 200
        },
        {
            accessorKey: 'user.fullName',
            header: 'Họ tên',
        },
        {
            accessorKey: 'user.gender',
            header: 'Giới tính',
            size: 160,
            Cell: ({ cell }) => {
                const value = cell.getValue<number>();
                return value === 1 ? 'Nam' : 'Nữ';
            }
        },
        {
            accessorKey: 'dateOfBirth',
            header: 'Ngày sinh',
            size: 180,
            accessorFn(originalRow) {
                if (!originalRow.user?.dateOfBirth) return ''
                return utils_date_DateToDDMMYYYString(new Date(originalRow.user?.dateOfBirth ?? ''));
            },
        },
        {
            accessorKey: 'isEnabled',
            header: 'Trạng thái',
            size: 160,
        },
        // {
        //     accessorKey: 'user.classCode',
        //     header: 'Tên lớp',
        // },
        {
            accessorKey: 'user.className',
            header: 'Tên lớp',
        },
        {
            accessorKey: 'subLecturerCode',
            header: 'Mã cố vấn học tập',
            size: 200,
        },
        {
            // accessorKey: '',
            header: 'Mã giáo viên chủ nhiệm',
            size: 220,
        },
        {
            // accessorKey: 'major.code',
            header: 'Mã khối',
            size: 140,
        },
        // {
        //     accessorKey: 'user.majorsCode',
        //     header: 'Mã ngành',
        //     size: 140,
        // },
        {
            accessorKey: 'user.majorsName',
            header: 'Tên ngành',
            size: 160,
        },
        {
            accessorKey: 'user.facultyCode',
            header: 'Mã khoa',
            size: 140,
        },
    ], [])

    if (Q_StudentList.isLoading) return <Skeleton height={'80vh'} w={'100%'} />
    if (Q_StudentList.isError) return '...error'

    return (
        <MyFieldset title={`Danh sách`}>
            <MyDataTable
                columns={columns}
                data={Q_StudentList.data ?? []}
                enableRowSelection={true}
                enableRowNumbers={false}
                renderTopToolbarCustomActions={({ table }) => {
                    const selectedRows =
                        table.getSelectedRowModel().flatRows.map((item) => item.original) ||
                        [];

                    return <>
                        <SemesterStudentListCreate />
                        {storePermission.state?.currentPermissionPage?.isCreate && <AQButtonCreateByImportFile
                            setImportedData={setImportData}
                            form={form_multiple}
                            onSubmit={() => console.log(form_multiple.values)}
                        >
                            Import
                        </AQButtonCreateByImportFile>}
                        {storePermission.state?.currentPermissionPage?.isExport && <AQButtonExportData
                            isAllData={true}
                            objectName="dsSinhVien"
                            data={[]}
                            exportConfig={exportConfig}
                        />}
                        <MyButtonDeleteList
                            hidden={!storePermission?.state?.currentPermissionPage?.isDelete}
                            onSubmit={() => service_studentActivityPlan.deleteList(selectedRows.map((item) => ({
                                id: item.id,
                                code: item.user?.code,
                                name: item.user?.fullName,
                                isEnabled: item.isEnabled,
                            } as IBaseEntity)))}
                            contextData={selectedRows.map((item) => item.user?.code).join(", ")}
                        />
                        <MyButton color='green' onClick={() => { }}>
                            Đồng bộ từ EduSoft.NET
                        </MyButton>
                    </>
                }}
                renderRowActions={({ row }) => {
                    return <MyCenterFull>
                        <SemesterStudentListUpdate values={row.original} />
                        <SemesterStudentListDelete code={row.original.user?.code ?? ''} id={row.original.id!} />
                    </MyCenterFull>
                }}
            />
        </MyFieldset>
    );
}

