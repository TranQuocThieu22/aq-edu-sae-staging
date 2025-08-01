'use client';
import { service_standard } from "@/api/services/service_standard";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { IStandard } from "@/interfaces/standard";
import { Button, Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconTrash } from "@tabler/icons-react";
import { AQButtonCreateByImportFile, AQButtonExportData } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import EvaluationScoreButtonCreate from "./EvaluationScoreButtonCreate";
import EvaluationScoreButtonDelete from "./EvaluationScoreButtonDelete";
import EvaluationScoreButtonUpdate from "./EvaluationScoreButtonUpdate";



export default function EvaluationScoreTable() {
    const permissionStore = useStore_Permission()
    const [importData, setImportData] = useState(false);
    const standardQuery = useMyReactQuery({
        queryKey: ["EvaluationScoreTable_Read_Standard_GetAll"],
        axiosFn: () => service_standard.getAll(),
    });

    const form_mutiple = useForm<any>({
        initialValues: {
            importData: [],
        },
    });

    const exportconfig = {
        fields: [
            {
                fieldName: "code",
                header: "Mã nhóm"
            },
            {
                fieldName: "name",
                header: "Tên nhóm"
            },
            {
                fieldName: "maxPoint",
                header: "Giới hạn điểm tối đa"
            },
            {
                fieldName: "note",
                header: "Ghi chú"
            }
        ]
    }
    const columns = useMemo<MRT_ColumnDef<IStandard>[]>(
        () => [
            {
                header: "Mã nhóm",
                accessorKey: "code",
            },
            {
                header: "Tên nhóm",
                accessorKey: "name",
            },
            {
                header: "Giới hạn điểm tối đa",
                accessorKey: "maxPoint",
            },
            {
                header: "Ghi chú",
                accessorKey: "note",
            }
        ],
        []
    );

    // xử lí trạng thái dữ liệu
    if (standardQuery.isLoading) return "đang tải dữ liệu";
    if (standardQuery.isError) return "không có dữ liệu";

    return (
        <MyFieldset title={"Khung điểm đánh giá"}>
            <MyFlexColumn>
                <MyDataTable
                    enableRowSelection={true}
                    enableRowNumbers={true}
                    renderTopToolbarCustomActions={({ table }) => {
                        return (
                            <>
                                <Group>
                                    <EvaluationScoreButtonCreate />
                                    {permissionStore.state.currentPermissionPage?.isCreate && <AQButtonCreateByImportFile setImportedData={setImportData} form={form_mutiple} onSubmit={() => {
                                        console.log(form_mutiple.values);

                                    }} >s</AQButtonCreateByImportFile>}
                                    {permissionStore.state.currentPermissionPage?.isExport && <AQButtonExportData
                                        isAllData={true}
                                        objectName="KD_DanhGia"
                                        data={standardQuery.data || []}
                                        exportConfig={exportconfig}
                                    />}
                                    <Button
                                        hidden={permissionStore.state.currentPermissionPage?.isDelete == false}
                                        color="red" leftSection={<IconTrash />}>Xóa</Button>
                                </Group>
                            </>
                        )
                    }}
                    columns={columns}
                    data={standardQuery.data || []}
                    renderRowActions={({ row }) => {
                        return (

                            <MyCenterFull>
                                <EvaluationScoreButtonUpdate values={row.original} />
                                <EvaluationScoreButtonDelete code={row.original.code!} id={row.original.id!} />
                            </MyCenterFull>
                        )
                    }}
                />
            </MyFlexColumn>
        </MyFieldset>
    );
}