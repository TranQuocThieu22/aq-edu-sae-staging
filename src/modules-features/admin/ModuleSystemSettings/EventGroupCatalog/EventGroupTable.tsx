"use client"
import { service_eventGroup } from "@/api/services/service_eventGroup";
import AQButtonCreateByImportFile from "@/components/Buttons/ButtonCRUD/AQButtonCreateByImportFile";
import AQButtonExportData from "@/components/Buttons/ButtonCRUD/AQButtonExportData";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import { IEventGroup } from "@/interfaces/eventGroup";
import { Checkbox, Group, Text } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import EventGroupCreateButton from "./EventGroupCreateButton";
import EventGroupDeleteButton from "./EventGroupDeleteButton";
import EventGroupDeleteListButton from "./EventGroupDeleteListButton";
import EventGroupUpdateButton from "./EventGroupUpdateButton";

export default function EventGroupTable() {
  const permissionStore = useStore_Permission()
  const { data: eventGroups, isLoading, isError, refetch } = useMyReactQuery({
    queryKey: ["eventGroup"],
    axiosFn: () => service_eventGroup.getAll()
  })
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});
  const [importData, setImportData] = useState<any[]>([]);

  const form_multiple = useForm<any>({
    initialValues: {
      importedData: []
    },
  });

  const columns = useMemo<MRT_ColumnDef<IEventGroup>[]>(
    () => [
      {
        accessorKey: "code",
        header: "Mã hoạt động",
        enableSorting: true,
      },
      {
        accessorKey: "name",
        header: "Tên hoạt động",
        enableSorting: true,
      },
      {
        accessorKey: "isDefault",
        header: "Mặc định",
        Cell: ({ row }) => (
          <MyCenterFull>
            <Checkbox checked={row.original.isDefault} readOnly />
          </MyCenterFull>
        ),
        enableSorting: true,
      },
    ],
    []
  );

  const exportConfig = {
    fields: [
      { fieldName: "code", header: "Mã hoạt động" },
      { fieldName: "name", header: "Tên hoạt động" },
      { fieldName: "isDefault", header: "Mặc định" },
    ]
  };

  if (isLoading) return <Text>Đang tải dữ liệu...</Text>;
  if (isError) return <Text>Lỗi tải dữ liệu</Text>;

  return (
    <MyFieldset title="Danh mục nhóm hoạt động">
      <MyDataTable
        columns={columns}
        data={eventGroups || []}
        enableRowNumbers
        enableColumnFilters
        enableGlobalFilter
        enablePagination
        enableRowSelection
        onRowSelectionChange={setRowSelection}
        state={{ rowSelection }}
        rowActionSize={120}
        renderTopToolbarCustomActions={({ table }) => (
          <Group>
            <EventGroupCreateButton />
            {permissionStore.state.currentPermissionPage?.isCreate && (
              <AQButtonCreateByImportFile
                setImportedData={setImportData}
                form={form_multiple}
                onSubmit={() => {
                  console.log(form_multiple.values);
                }}
              />
            )}
            {permissionStore.state.currentPermissionPage?.isExport && (
              <AQButtonExportData
                isAllData={true}
                objectName="dsNhomHoatDong"
                data={eventGroups || []}
                exportConfig={exportConfig}
              />
            )}
            {permissionStore.state.currentPermissionPage?.isDelete && <EventGroupDeleteListButton values={table.getSelectedRowModel().flatRows.flatMap(item => item.original)} />}
          </Group>
        )}
        renderRowActions={({ row }) => {
          const eventGroup = row.original;
          return (
            <MyCenterFull>
              <EventGroupUpdateButton eventGroup={eventGroup} refetch={refetch} />
              <EventGroupDeleteButton code={eventGroup.code!} id={eventGroup.id!} />
            </MyCenterFull>
          );
        }}
      />
    </MyFieldset>
  );
}
