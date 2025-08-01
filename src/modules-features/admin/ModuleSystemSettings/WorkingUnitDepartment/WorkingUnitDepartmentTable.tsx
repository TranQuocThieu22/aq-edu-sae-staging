'use client';
import { service_department } from "@/api/services/service_department";
import AQButtonCreateByImportFile from "@/components/Buttons/ButtonCRUD/AQButtonCreateByImportFile";
import AQButtonExportData from "@/components/Buttons/ButtonCRUD/AQButtonExportData";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { ENUM_DEPARTMENT_TYPE } from "@/constants/enum/global";
import { IDepartment } from "@/interfaces/department";
import { Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import WorkingUnitDepartmentCreateButton from "./WorkingUnitDepartmentCreateButton";
import WorkingUnitDepartmentDeleteButton from "./WorkingUnitDepartmentDeleteButton";
import WorkingUnitDepartmentDeleteListButton from "./WorkingUnitDepartmentDeleteListButton";
import WorkingUnitDepartmentUpdateButton from "./WorkingUnitDepartmentUpdateButton";


export default function WorkingUnitDepartmentTable() {
    const permissionStore = useStore_Permission()
    const departmentWorkingUnitQuery = useMyReactQuery({
        queryKey: ["getWorkingUnit"],
        axiosFn: () => service_department.getWorkingUnit()
    })

    const [importData, setImportData] = useState(false);

    const form_mutiple = useForm<any>({
        initialValues: {
            inporteData: [],
        },
    });

    const exportconfig = {
        fields: [
            {
                fieldName: "code",
                header: "Mã đơn vị"
            },
            {
                fieldName: "name",
                header: "Tên đơn vị"
            },
            {
                fieldName: "departmentType",
                header: "Loại đơn vị"
            }
        ]
    }
    const columns = useMemo<MRT_ColumnDef<IDepartment>[]>(
        () => [
            {
                header: "Mã đơn vị",
                accessorKey: "code",
            },
            {
                header: "Tên đơn vị",
                accessorKey: "name",
            },
            {
                header: "Loại đơn vị",
                accessorKey: "departmentType",
                accessorFn: (row) => {
                    return row.departmentType ? ENUM_DEPARTMENT_TYPE[row.departmentType] : "";
                }
            }
        ],
        []
    );

    // xử lí trạng thái dữ liệu
    if (departmentWorkingUnitQuery.isLoading) return "đang tải dữ liệu";
    if (departmentWorkingUnitQuery.isError) return "không có dữ liệu";

    return (
        <MyFieldset title={"Danh mục đơn vị công nhận điểm"}>

            <MyFlexColumn>
                <MyDataTable

                    enableRowSelection={true}
                    enableRowNumbers={true}
                    renderTopToolbarCustomActions={({ table }) => {
                        return (
                            <>
                                <Group>
                                    <WorkingUnitDepartmentCreateButton />
                                    <AQButtonCreateByImportFile
                                        setImportedData={setImportData}
                                        form={form_mutiple}
                                        onSubmit={() => {
                                            console.log(form_mutiple.values);
                                        }}
                                        hidden={!permissionStore.state.currentPermissionPage?.isCreate}
                                    />
                                    {permissionStore.state.currentPermissionPage?.isExport && (
                                        <AQButtonExportData
                                            isAllData={true}
                                            objectName="dsDonViCongNhanDiem"
                                            data={departmentWorkingUnitQuery.data || []}
                                            exportConfig={exportconfig}
                                        />)}
                                    <WorkingUnitDepartmentDeleteListButton values={table.getSelectedRowModel().flatRows.flatMap(item => item.original)} />
                                </Group>
                            </>
                        )
                    }}
                    columns={columns}
                    data={departmentWorkingUnitQuery.data || []}
                    renderRowActions={({ row }) => {
                        return (

                            <MyCenterFull>
                                <WorkingUnitDepartmentUpdateButton values={row.original} />
                                <WorkingUnitDepartmentDeleteButton code={row.original.code || ""} id={row.original.id!} />
                            </MyCenterFull>
                        )
                    }
                    }
                />
            </MyFlexColumn>
        </MyFieldset>
    );
}