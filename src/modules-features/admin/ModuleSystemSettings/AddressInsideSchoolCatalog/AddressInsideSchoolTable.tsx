"use client";
import { service_address } from "@/api/services/service_address";
import AQButtonCreateByImportFile from "@/components/Buttons/ButtonCRUD/AQButtonCreateByImportFile";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { IAddress } from "@/interfaces/address";
import { Group } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import AddressInsideSchoolCreateButton from "./AddressInsideSchoolCreateButton";
import AddressInsideSchoolDeleteButton from "./AddressInsideSchoolDeleteButton";
import AddressInsideSchoolDeleteList from "./AddressInsideSchoolDeleteList";
import AddressInsideSchoolUpdateButton from "./AddressInsideSchoolUpdateButton";

export default function AddressInsideSchoolTable() {
    const permissionStore = useStore_Permission()
    const [importData, setImportData] = useState(false);

    const form_multiple = useForm<any>({
        initialValues: {
            importedData: []
        },
    });

    const form = useForm<IAddress>({
        initialValues: {
            id: 0,
            code: "",
            name: "",
            capacity: 0,
        },
    });

    const query_Address_FindbyInsiteSchool = useMyReactQuery({
        queryKey: ["address", "isInsiteSchool"],
        axiosFn: () => service_address.findbyInsiteSchool({
            isInsiteSchool: true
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

    if (query_Address_FindbyInsiteSchool.isLoading) return "Loading...";
    if (query_Address_FindbyInsiteSchool.isError) return "Đã xảy ra lỗi khi tải dữ liệu";

    return (
        <MyFlexColumn>
            <MyFieldset title={`Danh mục địa điểm tổ chức trong Trường`}>
                <MyDataTable
                    enableRowSelection={true}
                    enableRowNumbers={true}
                    renderTopToolbarCustomActions={({ table }) => (
                        <Group>
                            <AddressInsideSchoolCreateButton />
                            <AQButtonCreateByImportFile
                                setImportedData={setImportData}
                                form={form_multiple}
                                onSubmit={() => console.log(form_multiple.values)}
                                hidden={!permissionStore.state.currentPermissionPage?.isCreate}
                            >
                                Import
                            </AQButtonCreateByImportFile>
                            {/* {permissionStore.state.currentPermissionPage?.isExport && (
                                <AQButtonExportData
                                isAllData={true}
                                objectName="dsAddress"
                                data={query_Address_FindbyInsiteSchool.data!}
                                exportConfig={exportConfig}
                                />
                                )} */}
                            <AddressInsideSchoolDeleteList values={table.getSelectedRowModel().flatRows.flatMap(item => item.original)} />
                        </Group>
                    )}
                    columns={columns}
                    data={query_Address_FindbyInsiteSchool.data || []}
                    renderRowActions={({ row }) => (
                        <MyCenterFull>
                            <AddressInsideSchoolUpdateButton data={row.original} />
                            <AddressInsideSchoolDeleteButton code={row.original.code!} id={row.original.id!} />
                        </MyCenterFull>
                    )}
                />
            </MyFieldset>
        </MyFlexColumn>
    );
}