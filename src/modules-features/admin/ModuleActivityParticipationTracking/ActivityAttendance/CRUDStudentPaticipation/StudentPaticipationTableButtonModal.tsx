"use client"

import { Flex, Group } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { IconPlus, IconUserPlus } from '@tabler/icons-react';
import { useQuery } from '@tanstack/react-query';
import { AQButtonExportData, MyActionIconModal, MyButton, MyCenterFull, MyDataTable, MyFieldset, MyNumberInput, MySelect } from 'aq-fe-framework/components';
import { MRT_ColumnDef } from 'mantine-react-table';
import { useMemo } from 'react';
import DeleteStudentParticipationButtonModal from './DeleteStudentParticipationButtonModal';
import { IStudentParticipationViewModal } from './Interfaces/IStudentParticipationViewModal';
import { IStudentViewModal } from './Interfaces/IStudentViewModal';
import UpdateStudentParticipationButtonModal from './UpdateStudentParticipationButtonModal';

export default function StudentPaticipationTableButtonModal() {
    const disc = useDisclosure();

    const sinhVienThamGiaQuery = useQuery<IStudentParticipationViewModal[]>({
        queryKey: ['Q_StudentPacitipation_List'],
        queryFn: async () => {
            return mockSinhVienThamGia || []
        },
    })

    const studentQuery = useQuery<IStudentViewModal[]>({
        queryKey: ['Q_Student_List'],
        queryFn: async () => {
            return mockStudentData || []
        },
    })

    const form = useForm<IStudentParticipationViewModal>({
        initialValues: {
            id: 0,
            diem: 0,
        },
        validate: {
            id: (value) => value ? null : 'Không được để trống',
            diem: (value) => value ? null : 'Không được để trống',
        }
    })

    const handleSubmit = async () => {
        try {
            const validationResult = form.validate()
            if (validationResult.hasErrors) return;
            form.reset();
        } catch (error) {
            notifications.show({
                message: "Có lỗi xảy ra khi thêm hoạt động.",
                color: "red",
            });
        }
    };

    const columns = useMemo<MRT_ColumnDef<IStudentParticipationViewModal>[]>(() => [
        {
            header: "Mã sinh viên", accessorKey: "maSV"
        },
        {
            header: "Họ và tên", accessorKey: "hoTen"
        },
        {
            header: "Mã lớp", accessorKey: "maLop", size: 150,
        },
        {
            header: "Mã khoa", accessorKey: "maKhoa", size: 150,
        },
        {
            header: "Điểm", accessorKey: "diem", size: 150,
        },
    ], [])

    const exportConfig = {
        fields: [
            { fieldName: 'maSV', header: 'Mã sinh viên' },
            { fieldName: 'hoTen', header: 'Họ và tên' },
            { fieldName: 'maLop', header: 'Mã lớp' },
            { fieldName: 'maKhoa', header: 'Mã khoa' },
            { fieldName: 'diem', header: 'Điểm' },
        ],
    };

    if (sinhVienThamGiaQuery.isLoading) return "Loading...";
    if (sinhVienThamGiaQuery.isError) return "Đã xảy ra lỗi khi tải dữ liệu";

    return (
        <Group>
            <MyActionIconModal
                modalSize={"80%"}
                variant="transparent"
                title="Danh sách sinh viên tham gia"
                icon={<IconUserPlus color="blue" />}
                disclosure={disc}
            >
                <Flex direction="row" gap={20} align={"flex-end"}>
                    <MySelect
                        label='Sinh viên'
                        w={350}
                        data={
                            studentQuery.data?.map((studentEvent) => ({
                                value: (studentEvent.id ?? '').toString(),
                                label: `${studentEvent.maSV} - ${studentEvent.hoTen}`,
                            })) || []}
                        onChange={(value) => {
                            form.setFieldValue('id', Number(value))
                        }}
                        clearable={false}
                        value={form.values.id ? form.values.id.toString() : null}
                        placeholder="Chọn sinh viên"
                        error={form.errors.id}
                    />
                    <MyNumberInput
                        w={150}
                        label="Điểm"
                        hideControls
                        {...form.getInputProps('diem')}
                    />
                    <MyButton
                        onClick={handleSubmit}
                        leftSection={<IconPlus />} color='blue'>
                        Thêm
                    </MyButton>
                </Flex>
                <MyFieldset title="Danh sách điểm rèn luyện quy đổi của sinh viên" >
                    <MyDataTable
                        enableRowSelection={true}
                        enableRowNumbers={true}
                        columns={columns}
                        data={sinhVienThamGiaQuery.data || []}
                        renderTopToolbarCustomActions={() => (
                            <Group>
                                <MyButton crudType="default" color='green'>Đồng bộ</MyButton>
                                <AQButtonExportData
                                    isAllData={true}
                                    objectName="dsSinhVienThamGia"
                                    data={sinhVienThamGiaQuery.data!}
                                    exportConfig={exportConfig}
                                />
                            </Group>
                        )}
                        renderRowActions={({ row }) => {
                            return (
                                <MyCenterFull>
                                    <UpdateStudentParticipationButtonModal data={row.original!} />
                                    <DeleteStudentParticipationButtonModal id={row.original.id!} code={row.original.maSV!} />
                                </MyCenterFull>
                            )
                        }}
                    >
                    </MyDataTable>
                </MyFieldset>
            </MyActionIconModal >
        </Group >
    )
}



const mockSinhVienThamGia: IStudentParticipationViewModal[] = [
    {
        id: 1,
        maSV: 'SV00001',
        hoTen: 'Tô Văn Ba',
        maLop: 'IT2401',
        maKhoa: 'CNTT',
        diem: 15,
    },
    {
        id: 2,
        maSV: 'SV00002',
        hoTen: 'Tô Văn Hai',
        maLop: 'IT2401',
        maKhoa: 'CNTT',
        diem: 15,
    }
    ,
    {
        id: 3,
        maSV: 'SV00003',
        hoTen: 'Tô Văn Một',
        maLop: 'IT2401',
        maKhoa: 'CNTT',
        diem: 15,
    },
    {
        id: 4,
        maSV: 'SV00004',
        hoTen: 'Tô Văn Năm',
        maLop: 'IT2401',
        maKhoa: 'CNTT',
        diem: 15,
    },
    {
        id: 5,
        maSV: 'SV00005',
        hoTen: 'Tô Văn Sáu',
        maLop: 'IT2401',
        maKhoa: 'CNTT',
        diem: 15,
    },
    {
        id: 6,
        maSV: 'SV00006',
        hoTen: 'Tô Văn Bảy',
        maLop: 'IT2401',
        maKhoa: 'CNTT',
        diem: 15,
    },
]

const mockStudentData: IStudentViewModal[] = [
    {
        id: 1,
        maSV: 'SV00001',
        hoTen: 'Tô Văn Ba',
    },
    {
        id: 2,
        maSV: 'SV00002',
        hoTen: 'Nguyễn Văn Hai',
    },
    {
        id: 3,
        maSV: 'SV00003',
        hoTen: 'Nguyễn Văn Một',
    },
    {
        id: 4,
        maSV: 'SV00004',
        hoTen: 'Nguyễn Văn Năm',
    },

]
