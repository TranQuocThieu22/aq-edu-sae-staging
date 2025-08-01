'use client'

import { utils_date_DateToDDMMYYYString } from "@/utils/date";
import { Group } from "@mantine/core";
import { IconFileCode, IconFileExcel } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { AQButtonExportData, MyCenterFull, MyDataTable, MyFieldset, MyFlexColumn } from "aq-fe-framework/components";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo } from "react";
import StudentPaticipationTableButtonModal from "./CRUDStudentPaticipation/StudentPaticipationTableButtonModal";
import { IActivityViewModal } from "./Interfaces/IActivityViewModal";
import ViewQRButtonModal from "./ViewQRButtonModal";


export default function ActivityAttendanceTable() {
    const queryHoatDongNgoaiKhoa = useQuery<IActivityViewModal[]>({
        queryKey: ['Q_ActivityAttendance_List'],
        queryFn: async () => {
            return mockHoatDongNgoaiKhoa || []
        },
    })

    const columns = useMemo<MRT_ColumnDef<IActivityViewModal>[]>(() => [
        { header: "Điều", accessorKey: "maDieu", size: 150 },
        {
            header: "Hoạt động ngoại khóa", accessorKey: "tenHoatDong", size: 330,
        },
        { header: "Đơn vị tổ chức", accessorKey: "donViToChuc" },
        { header: "Đơn vị ghi nhận", accessorKey: "donViGhiNhan" },
        { header: "Đơn vị công nhận", accessorKey: "donViCongNhan" },
        { header: "Địa điểm tổ chức", accessorKey: "diaDiemToChuc" },
        { header: "SLSV dự kiến", accessorKey: "SLSVDuKien" },
        { header: "Điểm tối đa", accessorKey: "diemToiDa" },
        { header: "Điểm trừ", accessorKey: "diemTru" },
        { header: "Đối tượng SV", accessorKey: "doiTuongSV" },
        {
            header: "Từ ngày", accessorKey: "tuNgay",
            accessorFn(originalRow) {
                return !originalRow.tuNgay ? '' : utils_date_DateToDDMMYYYString(new Date(originalRow.tuNgay!));
            },
        },
        {
            header: "Đến ngày", accessorKey: "denNgay",
            accessorFn(originalRow) {
                return !originalRow.denNgay ? '' : utils_date_DateToDDMMYYYString(new Date(originalRow.denNgay!));
            },
        },
        {
            header: "Thêm SV", accessorKey: "themSV", size: 150,
            enableSorting: false,
            accessorFn: (row) => {
                return (
                    <MyCenterFull>
                        <StudentPaticipationTableButtonModal />
                    </MyCenterFull>
                )
            }
        },
        {
            header: "Import", accessorKey: "import",
            size: 150,
            enableSorting: false,
            accessorFn: (row) => {
                return (
                    <MyCenterFull>
                        <IconFileCode stroke={2} style={{ background: 'transparent' }} />
                    </MyCenterFull>
                )
            }
        },
        {
            header: "QR Code", accessorKey: "qrCode", size: 150,
            enableSorting: false,
            accessorFn: (row) => {
                return (
                    <MyCenterFull>
                        <ViewQRButtonModal eventValue={row} />
                    </MyCenterFull>
                )
            }
        },
        {
            header: "Export", accessorKey: "export", size: 150,
            enableSorting: false,
            accessorFn: (row) => {
                return (
                    <MyCenterFull>
                        <IconFileExcel stroke={2} style={{ background: 'transparent' }} />
                    </MyCenterFull>
                )
            }
        },
    ], [])

    const exportConfig = {
        fields: [
            { fieldName: "maDieu", header: "Điều" },
            { fieldName: "tenHoatDong", header: "Hoạt động ngoại khóa" },
            { fieldName: "donViToChuc", header: "Đơn vị tổ chức" },
            { fieldName: "donViGhiNhan", header: "Đơn vị ghi nhận" },
            { fieldName: "donViCongNhan", header: "Đơn vị công nhận" },
            { fieldName: "diaDiemToChuc", header: "Địa điểm tổ chức" },
            { fieldName: "SLSVDuKien", header: "SLSV dự kiến" },
            { fieldName: "diemToiDa", header: "Điểm tối đa" },
            { fieldName: "diemTru", header: "Điểm trừ" },
            { fieldName: "doiTuongSV", header: "Đối tượng SV" },
            { fieldName: "tuNgay", header: "Từ ngày" },
            { fieldName: "denNgay", header: "Đến ngày" },
        ],
    };

    if (queryHoatDongNgoaiKhoa.isLoading) return "Loading...";
    if (queryHoatDongNgoaiKhoa.isError) return "Đã xảy ra lỗi khi tải dữ liệu";

    return (
        <MyFlexColumn >
            <MyFieldset title="Danh sách hoạt động ngoại khóa" >
                <MyDataTable
                    initialState={{
                        sorting: [{ id: 'maDieu', desc: false }],
                    }}
                    enableRowSelection={true}
                    enableRowNumbers={true}
                    renderTopToolbarCustomActions={() => (
                        <Group>
                            <AQButtonExportData
                                isAllData={true}
                                objectName="dsHoatDongNgoaiKhoa"
                                data={queryHoatDongNgoaiKhoa.data!}
                                exportConfig={exportConfig}
                            />
                        </Group>
                    )}
                    columns={columns}
                    data={queryHoatDongNgoaiKhoa.data || []}
                />
            </MyFieldset>
        </MyFlexColumn>
    )
};



const mockHoatDongNgoaiKhoa: IActivityViewModal[] = [
    {
        id: 1,
        maDieu: 'HD001',
        tenHoatDong: 'Hiến máu nhân đạo',
        donViToChuc: 'Đoàn trường',
        donViGhiNhan: 'Đoàn trường',
        donViCongNhan: 'Phòng công tác sinh viên',
        diaDiemToChuc: 'Sảnh B2',
        SLSVDuKien: 250,
        diemToiDa: 10,
        diemTru: 0,
        doiTuongSV: 'Toàn trường',
        tuNgay: '2025-01-12',
        denNgay: '2025-12-15'
    },
    {
        id: 2,
        maDieu: 'HD002',
        tenHoatDong: 'Không quy phạm quy định tổ chức thi',
        donViToChuc: 'Đoàn trường',
        donViGhiNhan: 'Đoàn trường',
        donViCongNhan: 'Phòng công tác sinh viên',
        diaDiemToChuc: 'Sảnh B2',
        SLSVDuKien: 250,
        diemToiDa: 10,
        diemTru: 0,
        doiTuongSV: 'Toàn trường',
        tuNgay: '2025-01-12',
        denNgay: '2025-12-15'
    },
    {
        id: 3,
        maDieu: 'HD003',
        tenHoatDong: 'Không quy phạm pháp luật an toàn giao thông',
        donViToChuc: 'Đoàn trường',
        donViGhiNhan: 'Đoàn trường',
        donViCongNhan: 'Phòng công tác sinh viên',
        diaDiemToChuc: 'Sảnh B2',
        SLSVDuKien: 250,
        diemToiDa: 10,
        diemTru: 0,
        doiTuongSV: 'Toàn trường',
        tuNgay: '2025-01-12',
        denNgay: '2025-12-15'
    },
    {
        id: 4,
        maDieu: 'HD004',
        tenHoatDong: 'Thực hiện nghĩa vụ đóng học phí',
        donViToChuc: 'Đoàn trường',
        donViGhiNhan: 'Đoàn trường',
        donViCongNhan: 'Phòng công tác sinh viên',
        diaDiemToChuc: 'Sảnh B2',
        SLSVDuKien: 250,
        diemToiDa: 10,
        diemTru: 0,
        doiTuongSV: 'Toàn trường',
        tuNgay: '2025-01-12',
        denNgay: '2025-12-15'
    },
]