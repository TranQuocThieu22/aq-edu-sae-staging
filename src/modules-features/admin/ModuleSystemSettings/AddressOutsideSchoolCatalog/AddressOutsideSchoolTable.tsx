'use client';

import { service_address } from "@/api/services/service_address";
import AQButtonCreateByImportFile from "@/components/Buttons/ButtonCRUD/AQButtonCreateByImportFile";
import AQButtonExportData from "@/components/Buttons/ButtonCRUD/AQButtonExportData";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { IAddress } from "@/interfaces/address";
import { Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyFieldset } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import AddressInsideSchoolDeleteList from "./AddressInsideSchoolDeleteList";
import AddressOutsideSchoolCreateButton from "./AddressOutsideSchoolCreateButton";
import AddressOutsideSchoolDeleteButton from "./AddressOutsideSchoolDeleteButton";
import AddressOutsideSchoolUpdateButton from "./AddressOutsideSchoolUpdateButton";

export default function AddressOutsideSchoolTable() {
    const permissionStore = useStore_Permission()
    const [importData, setImportData] = useState(false);
    const form_multiple = useForm<any>({
        initialValues: {
            importedData: []
        },
    });

    const Q_address_isNotInsiteSchool = useMyReactQuery({
        queryKey: ["address", "isNotInsiteSchool"],
        axiosFn: () => service_address.findbyInsiteSchool({
            isInsiteSchool: false
        })
    })

    const columns = useMemo<MRT_ColumnDef<IAddress>[]>(() => [
        { header: "Mã địa điểm", accessorKey: "code" },
        { header: "Tên địa điểm", accessorKey: "name" },
        { header: "Sức chứa", accessorKey: "capacity" },
    ], []);

    const exportConfig = {
        fields: [
            { fieldName: "code", header: "Mã địa điểm" },
            { fieldName: "name", header: "Tên địa điểm" },
            { fieldName: "capacity", header: "Sức chức" },
            { fieldName: "nguoiCapNhat", header: "Người cập nhật" },
            { fieldName: "ngayCapNhat", header: "Ngày cập nhật" },
        ],
    };

    if (Q_address_isNotInsiteSchool.isLoading) return "Loading...";
    if (Q_address_isNotInsiteSchool.isError) return "Đã xảy ra lỗi khi tải dữ liệu";

    return (
        <MyFlexColumn>
            <MyFieldset title={`Danh mục địa điểm tổ chức ngoài Trường`}>
                <MyDataTable
                    enableRowSelection={true}
                    enableRowNumbers={true}
                    renderTopToolbarCustomActions={({ table }) => (
                        <Group>
                            <AddressOutsideSchoolCreateButton />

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
                                    objectName="dsDiaDiemToChucNgoaiTruong"
                                    data={Q_address_isNotInsiteSchool.data!}
                                    exportConfig={exportConfig}
                                />

                            )}
                            <AddressInsideSchoolDeleteList values={table.getSelectedRowModel().flatRows.flatMap(item => item.original)} />

                        </Group>
                    )}
                    columns={columns}
                    data={Q_address_isNotInsiteSchool.data || []}
                    renderRowActions={({ row }) => (
                        <MyCenterFull>
                            <AddressOutsideSchoolUpdateButton data={row.original} />
                            <AddressOutsideSchoolDeleteButton id={row.original.id!} code={row.original.code!} />
                        </MyCenterFull>
                    )}
                />
            </MyFieldset>
        </MyFlexColumn>
    );
}
