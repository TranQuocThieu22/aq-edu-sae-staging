'use client';
import { service_scoreTransform } from "@/api/services/service_scoreTransform";
import AQButtonCreateByImportFile from "@/components/Buttons/ButtonCRUD/AQButtonCreateByImportFile";
import AQButtonExportData from "@/components/Buttons/ButtonCRUD/AQButtonExportData";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { Button, Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconTrash } from "@tabler/icons-react";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import ScoreTransformCreateButton from "./ScoreTransformCreateButton";
import ScoreTransformDeleteButton from "./ScoreTransformDeleteButton";
import ScoreTransformUpdateButton from "./ScoreTransformUpdateButton";

export default function ScoreTransformTable() {
    const ScoreTransform = useMyReactQuery({
        queryKey: ["F_7cinma6a3g_Read_ScoreTransform"],
        axiosFn: () => service_scoreTransform.getAll(),
    });

    const [importData, setImportData] = useState(false);

    const form_mutiple = useForm<any>({
        initialValues: {
            inporteData: [],
        },
    });

    const exportconfig = {
        fields: [
            {
                fieldName: "averageScore",
                header: "Ngưỡng điểm học tập >="
            },
            {
                fieldName: "point",
                header: "Điểm rèn luyện quy đổi"
            }
        ]
    }
    const columns = useMemo<MRT_ColumnDef<IScoreTransform>[]>(() => [
        {
            header: "Mức quy đổi",
            id: "index",
            Cell: ({ row }) => row.index + 1,
            size: 50,
        },
        {
            header: "Ngưỡng điểm học tập >=",
            accessorKey: "averageScore",
        },
        {
            header: "Điểm rèn luyện quy đổi",
            accessorKey: "point",
        }
    ], []);


    // xử lí trạng thái dữ liệu
    if (ScoreTransform.isLoading) return "đang tải dữ liệu";
    if (ScoreTransform.isError) return "không có dữ liệu";

    return (
        <MyFieldset title={"Danh sách thang đo điểm học tập và quy đổi điểm rèn luyện"}>
            <MyFlexColumn >
                <MyDataTable
                    columns={columns}
                    data={ScoreTransform.data || []}
                    enableRowSelection={true}
                    enableRowNumbers={false}
                    renderTopToolbarCustomActions={({ table }) => {
                        return (
                            <>
                                <Group>
                                    <ScoreTransformCreateButton />
                                    <AQButtonCreateByImportFile setImportedData={setImportData} form={form_mutiple} onSubmit={() => {
                                        console.log(form_mutiple.values);

                                    }}>s</AQButtonCreateByImportFile>
                                    <AQButtonExportData
                                        isAllData={true}
                                        objectName="7cinma6a3g"
                                        data={ScoreTransform.data || []}
                                        exportConfig={exportconfig} />
                                    <Button color="red" leftSection={<IconTrash />}>Xóa</Button>

                                </Group>
                            </>
                        );
                    }}
                    renderRowActions={({ row }) => {
                        return (
                            <MyCenterFull>
                                <ScoreTransformUpdateButton values={row.original} />
                                <ScoreTransformDeleteButton id={row.original.id!} />
                            </MyCenterFull>
                        );
                    }} />
            </MyFlexColumn>
        </MyFieldset>
    );
}