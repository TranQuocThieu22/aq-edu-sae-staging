'use client'
import MySelect from "@/components/Combobox/Select/MySelect";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import { Group, Text } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { AQButtonExportData, MyDataTable } from "aq-fe-framework/components";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo } from "react";
import { IStudentActivityScore } from "./Interfaces/IStudentActivityScore";
import SyncDataStudentActivityScoreButton from "./SyncDataStudentActivityScoreButton";

export default function StudentActivityScoreConvertFormAcademicTable() {

    const { data: data, isLoading, isError } = useQuery({
        queryKey: ['Q_StudentActivityScoreConvertFormAcademic_List'],
        queryFn: () => {
            return mockData;
        }
    });

    const exportConfig = {
        fields: [
            {
                fieldName: "maSinhVien",
                header: "Mã sinh viên",
            },
            {
                fieldName: "hoTen",
                header: "Họ tên",
            },
            {
                fieldName: "maLop",
                header: "Mã lớp",
            },
            {
                fieldName: "maKhoa",
                header: "Mã khoa",
            },
            {
                fieldName: "soTinChiDKTrongHK",
                header: "Số tín chỉ ĐK trong học kỳ",
            },
            {
                fieldName: "diemTBHKHe10",
                header: "Điểm trung bình HK hệ 10",
            },
            {
                fieldName: "diemTBTLHe10",
                header: "Điểm trung bình tích lỹ hệ 10",
            },
            {
                fieldName: "diemTBHKHe4",
                header: "Điểm trung bình học kỳ hệ 4",
            },
            {
                fieldName: "diemTBTLHe4",
                header: "Điểm trung bình tích lũy hệ 4",
            },
            {
                fieldName: "diemRenLuyenQuyDoi",
                header: "Điểm rèn luyện quy đổi",
            }
        ]
    };

    const columns = useMemo<MRT_ColumnDef<IStudentActivityScore>[]>(() => [
        {
            accessorKey: "maSinhVien",
            header: "Mã sinh viên",
        },
        {
            accessorKey: "hoTen",
            header: "Họ tên",
        },
        {
            accessorKey: "maLop",
            header: "Mã lớp",
        },
        {
            accessorKey: "maKhoa",
            header: "Mã khoa",
        },
        {
            accessorKey: "soTinChiDKTrongHK",
            header: "Số tín chỉ ĐK trong học kỳ",
        },
        {
            accessorKey: "diemTBHKHe10",
            header: "Điểm trung bình HK hệ 10",
        },
        {
            accessorKey: "diemTBTLHe10",
            header: "Điểm trung bình tích lỹ hệ 10",
        },
        {
            accessorKey: "diemTBHKHe4",
            header: "Điểm trung bình học kỳ hệ 4",
        },
        {
            accessorKey: "diemTBTLHe4",
            header: "Điểm trung bình tích lũy hệ 4",
        },
        {
            accessorKey: "diemRenLuyenQuyDoi",
            header: "Điểm rèn luyện quy đổi",
        }
    ], [])

    if (isLoading) return <Text>Đang tải dữ liệu...</Text>;
    if (isError) return <Text>Lỗi tải dữ liệu</Text>;

    return (
        <>
            <MySelect
                mb={10}
                w="25%"
                label="Nguồn dữ liệu dùng quy đổi"
                data={duLieuDungQuyDoiSelectData}
                defaultValue={duLieuDungQuyDoiSelectData[0]}
            />
            <MyFieldset title="Danh sách điểm rèn luyện quy đổi của sinh viên">
                <MyDataTable
                    columns={columns}
                    data={data || []}
                    enableRowSelection={true}
                    renderTopToolbarCustomActions={({ table }) => (
                        <Group>
                            <SyncDataStudentActivityScoreButton />
                            <AQButtonExportData
                                isAllData={true}
                                objectName="Danh_sach_diem_ren_luyen_quy_doi_cua_sinh_vien"
                                data={data || []}
                                exportConfig={exportConfig}
                            />
                        </Group>
                    )}
                />
            </MyFieldset>
        </>
    );
}

const duLieuDungQuyDoiSelectData = [
    "Điểm trung bình học kỳ hệ 10",
    "Điểm trung bình tích lũy hệ 10",
    "Điểm trung bình học kỳ hệ 4",
    "Điểm trung bình tích lũy hệ 4",
    "Số tín chỉ đăng ký trong học kỳ"
];


const mockData: IStudentActivityScore[] = [
    {
        maSinhVien: "SV00001",
        hoTen: "Tô Văn Ba",
        maLop: "IT2401",
        maKhoa: "CNTT",
        soTinChiDKTrongHK: 14,
        diemTBHKHe10: 7.3,
        diemTBTLHe10: 7.6,
        diemTBHKHe4: 2.8,
        diemTBTLHe4: 2.9,
        diemRenLuyenQuyDoi: 8,
    },
    {
        maSinhVien: "SV00002",
        hoTen: "Tô Văn Hai",
        maLop: "IT2401",
        maKhoa: "CNTT",
        soTinChiDKTrongHK: 14,
        diemTBHKHe10: 7.3,
        diemTBTLHe10: 7.6,
        diemTBHKHe4: 2.8,
        diemTBTLHe4: 2.9,
        diemRenLuyenQuyDoi: 8,
    },
    {
        maSinhVien: "SV00003",
        hoTen: "Tô Văn Một",
        maLop: "IT2401",
        maKhoa: "CNTT",
        soTinChiDKTrongHK: 14,
        diemTBHKHe10: 7.3,
        diemTBTLHe10: 7.6,
        diemTBHKHe4: 2.8,
        diemTBTLHe4: 2.9,
        diemRenLuyenQuyDoi: 8,
    },
    {
        maSinhVien: "SV00004",
        hoTen: "Tô Văn Năm",
        maLop: "IT2401",
        maKhoa: "CNTT",
        soTinChiDKTrongHK: 14,
        diemTBHKHe10: 7.3,
        diemTBTLHe10: 7.6,
        diemTBHKHe4: 2.8,
        diemTBTLHe4: 2.9,
        diemRenLuyenQuyDoi: 8,
    },
    {
        maSinhVien: "SV00005",
        hoTen: "Tô Văn Sáu",
        maLop: "IT2401",
        maKhoa: "CNTT",
        soTinChiDKTrongHK: 14,
        diemTBHKHe10: 7.3,
        diemTBTLHe10: 7.6,
        diemTBHKHe4: 2.8,
        diemTBTLHe4: 2.9,
        diemRenLuyenQuyDoi: 8,
    },
    {
        maSinhVien: "SV00006",
        hoTen: "Tô Văn Bảy",
        maLop: "IT2401",
        maKhoa: "CNTT",
        soTinChiDKTrongHK: 14,
        diemTBHKHe10: 7.3,
        diemTBTLHe10: 7.6,
        diemTBHKHe4: 2.8,
        diemTBTLHe4: 2.9,
        diemRenLuyenQuyDoi: 8,
    },
]

