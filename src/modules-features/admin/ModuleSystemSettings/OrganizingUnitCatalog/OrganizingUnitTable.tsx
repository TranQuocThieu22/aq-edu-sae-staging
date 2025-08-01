'use client';

import { service_department } from "@/api/services/service_department";
import AQButtonCreateByImportFile from "@/components/Buttons/ButtonCRUD/AQButtonCreateByImportFile";
import AQButtonExportData from "@/components/Buttons/ButtonCRUD/AQButtonExportData";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { IDepartment } from "@/interfaces/department";
import { Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyFieldset } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import OrganizingUnitCreateButton from "./OrganizingUnitCreateButton";
import OrganizingUnitDeleteButton from "./OrganizingUnitDeleteButton";
import OrganizingUnitDeleteListButton from "./OrganizingUnitDeleteListButton";
import OrganizingUnitUpdateButton from "./OrganizingUnitUpdateButton";

export default function OrganizingUnitTable() {
    const permissionStore = useStore_Permission()
    const [importData, setImportData] = useState(false);
    const form_multiple = useForm<any>({
        initialValues: {
            importedData: []
        },
    });


    const form = useForm<IDepartment>({
        initialValues: {
            id: 0,
            code: "",
            name: "",
        },
    });

    const query = useMyReactQuery({
        queryKey: ["getDepartmentOnly"],
        axiosFn: () => service_department.getDepartmentOnly()
    })

    const columns = useMemo<MRT_ColumnDef<IDepartment>[]>(() => [
        { header: "Mã đơn vị", accessorKey: "code" },
        { header: "Tên đơn vị", accessorKey: "name" },
    ], []);

    const exportConfig = {
        fields: [
            { fieldName: "code", header: "Mã đơn vị" },
            { fieldName: "name", header: "Tên đơn vị" },
            { fieldName: "nguoiCapNhat", header: "Người cập nhật" },
            { fieldName: "ngayCapNhat", header: "Ngày cập nhật" },
        ],
    };

    if (query.isLoading) return "Loading...";
    if (query.isError) return "Đã xảy ra lỗi khi tải dữ liệu";

    return (
        <MyFlexColumn>
            <MyFieldset title={`Danh mục đơn vị tổ chức`}>
                <MyDataTable
                    enableRowSelection={true}
                    enableRowNumbers={true}
                    renderTopToolbarCustomActions={({ table }) => (
                        <Group>
                            <OrganizingUnitCreateButton />
                            <AQButtonCreateByImportFile
                                setImportedData={setImportData}
                                form={form_multiple}
                                onSubmit={() => console.log(form_multiple.values)}
                                hidden={!permissionStore.state.currentPermissionPage?.isCreate}
                            >
                                Import
                            </AQButtonCreateByImportFile>
                            {permissionStore.state.currentPermissionPage?.isExport && (
                                <AQButtonExportData
                                    isAllData={true}
                                    objectName="dsDonViToChuc"
                                    data={query.data!}
                                    exportConfig={exportConfig}
                                />
                            )}
                            <OrganizingUnitDeleteListButton values={table.getSelectedRowModel().flatRows.flatMap(item => item.original)} />
                        </Group>
                    )}
                    columns={columns}
                    data={(query.data || []).map(item => ({ ...item, id: item.id || 0 }))}
                    renderRowActions={({ row }) => (
                        <MyCenterFull>
                            <OrganizingUnitUpdateButton data={row.original} />
                            <OrganizingUnitDeleteButton id={row.original.id!} code={row.original.code!} />
                        </MyCenterFull>
                    )}
                />
            </MyFieldset>
        </MyFlexColumn>
    );
}