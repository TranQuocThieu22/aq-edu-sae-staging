'use client';

import AQButtonCreateByImportFile from "@/components/Buttons/ButtonCRUD/AQButtonCreateByImportFile";
import AQButtonExportData from "@/components/Buttons/ButtonCRUD/AQButtonExportData";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { Button, Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconTrash } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { MyCenterFull, MyFieldset } from "aq-fe-framework/components";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import AcademicToActivityScoreScaleCreateButton from "./AcademicToActivityScoreScaleCreateButton";
import AcademicToActivityScoreScaleDeleteButton from "./AcademicToActivityScoreScaleDeleteButton";
import AcademicToActivityScoreScaleUpdateButton from "./AcademicToActivityScoreScaleUpdateButton";
import { IAcademicToActivityScoreScale } from "./Interfaces/IAcademicToActivityScoreScale";


export default function AcademicToActivityScoreScaleTable() {
    const [importData, setImportData] = useState(false);
    const form_multiple = useForm<any>({
        initialValues: {
            importedData: []
        },
    });

    const queryAcademicToActivityScoreScale = useQuery<IAcademicToActivityScoreScale[]>({
        queryKey: ["Q_AcademicToActivityScoreScale_List"],
        queryFn: async () => mockData
    });

    const columns = useMemo<MRT_ColumnDef<IAcademicToActivityScoreScale>[]>(() => [
        { header: "Mức quy đổi", accessorKey: "mucQuyDoi" },
        { header: "Ngưỡng điểm học tập >= ", accessorKey: "nguongDiemHocTapLonHonBang" },
        { header: "Điểm rèn luyện quy đổi", accessorKey: "diemRenLuyenQuyDoi" },

    ], []);

    const exportConfig = {
        fields: [
            { fieldName: "mucQuyDoi", header: "Mức quy đổi" },
            { fieldName: "nguongDiemHocTapLonHonBang", header: "Ngưỡng điểm học tập >= " },
            { fieldName: "diemRenLuyenQuyDoi", header: "Điểm rèn luyện quy đổi" },
        ],
    };

    if (queryAcademicToActivityScoreScale.isLoading) return "Loading...";
    if (queryAcademicToActivityScoreScale.isError) return "Đã xảy ra lỗi khi tải dữ liệu";

    return (
        <MyFlexColumn>
            <MyFieldset title={`Danh sách thang đo điểm học tập và quy đổi điểm rèn luyện`}>
                <MyDataTable
                    enableRowSelection={true}
                    enableRowNumbers={true}
                    renderTopToolbarCustomActions={({ table }) => (
                        <Group>
                            <AcademicToActivityScoreScaleCreateButton />
                            <AQButtonCreateByImportFile
                                setImportedData={setImportData}
                                form={form_multiple}
                                onSubmit={() => console.log(form_multiple.values)}
                            >
                                Import
                            </AQButtonCreateByImportFile>
                            <AQButtonExportData
                                isAllData={true}
                                objectName="dsThangDoDiemHocTapVaQuyDoiDiemRenLuyen"
                                data={queryAcademicToActivityScoreScale.data!}
                                exportConfig={exportConfig}
                            />
                            <Button leftSection={<IconTrash />} color="red">
                                Xóa
                            </Button>
                        </Group>
                    )}
                    columns={columns}
                    data={queryAcademicToActivityScoreScale.data!}
                    renderRowActions={({ row }) => (
                        <MyCenterFull>
                            <AcademicToActivityScoreScaleUpdateButton data={row.original} />
                            <AcademicToActivityScoreScaleDeleteButton id={row.original.mucQuyDoi!} code={row.original.mucQuyDoi!} />
                        </MyCenterFull>
                    )}
                />
            </MyFieldset>
        </MyFlexColumn>
    );
}




const mockData: IAcademicToActivityScoreScale[] = [
    {
        mucQuyDoi: 1,
        nguongDiemHocTapLonHonBang: 5,
        diemRenLuyenQuyDoi: 10
    },
    {
        mucQuyDoi: 2,
        nguongDiemHocTapLonHonBang: 3,
        diemRenLuyenQuyDoi: 5
    },
    {
        mucQuyDoi: 3,
        nguongDiemHocTapLonHonBang: 3,
        diemRenLuyenQuyDoi: 0
    },
    {
        mucQuyDoi: 4,
        nguongDiemHocTapLonHonBang: 5,
        diemRenLuyenQuyDoi: 3
    },
    {
        mucQuyDoi: 5,
        nguongDiemHocTapLonHonBang: 0,
        diemRenLuyenQuyDoi: 0
    }
];