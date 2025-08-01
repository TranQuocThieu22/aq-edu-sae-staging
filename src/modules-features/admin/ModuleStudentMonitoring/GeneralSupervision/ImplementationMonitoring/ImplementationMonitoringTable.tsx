'use client';
import { service_event } from "@/api/services/service_event";
import AQButtonCreateByImportFile from "@/components/Buttons/ButtonCRUD/AQButtonCreateByImportFile";
import AQButtonExportData from "@/components/Buttons/ButtonCRUD/AQButtonExportData";
import MyButtonCreate from "@/components/Buttons/ButtonCRUD/MyButtonCreate";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import MySelect from "@/components/Combobox/Select/MySelect";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { IEvent } from "@/interfaces/event";
import { Flex, Group, Text } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";


export default function ImplementationMonitoringTable() {
    const permissionStore = useStore_Permission()
    const [importData, setImportData] = useState(false);
    const [filter, setFilter] = useState<string>("1");
    const form_multiple = useForm<any>({
        initialValues: {
            importedData: []
        },
    });

    const query = useMyReactQuery({
        queryKey: ["getEventOnPlan", filter],
        axiosFn: () => service_event.getEventOnPlan({
            isOrganization: filter == '1' ? false : filter == '2' ? false : true
        })
    });

    const columns = useMemo<MRT_ColumnDef<IEvent>[]>(() => [
        { header: "Điều", accessorKey: "standardCode" },
        {
            header: "Hoạt động ngoại khóa",
            accessorKey: "name",
            accessorFn: (row) => {
                return row.isRequired ?
                    <Flex>
                        <Text dangerouslySetInnerHTML={{ __html: row.name || '' }} />
                        <Text c="red">(*)</Text>
                    </Flex>
                    : <Text dangerouslySetInnerHTML={{ __html: row.name || '' }} />
            }
        },
        { header: "Đơn vị tổ chức", accessorKey: "hostName" },
        { header: "Đơn vị ghi nhận", accessorKey: "reviewdName" },
        { header: "Đơn vị công nhận", accessorKey: "completedName" },
        { header: "Địa điểm tổ chức", accessorKey: "addressName" },
        { header: "SLSV dự kiến", accessorKey: "quantity" },
        { header: "Điểm tối đa", accessorKey: "maxPoint" },
        { header: "Điểm trừ", accessorKey: "minPoint" },
        { header: "Đối tượng SV", accessorKey: "facultyName" },
        { header: "SLSV đã đăng ký", accessorKey: "registrationCount" },
        { header: "SLSV tham gia", accessorKey: "participationCount" },
    ], [filter, query.data]);

    const exportConfig = {
        fields: [
            { fieldName: "code", header: "Mã đơn vị" },
            { fieldName: "name", header: "Tên đơn vị" },
            { fieldName: "nguoiCapNhat", header: "Người cập nhật" },
            { fieldName: "ngayCapNhat", header: "Ngày cập nhật" },
        ],
    };

    return (
        <MyFlexColumn>
            <Flex align={'center'} gap={10} maw={400}>
                <Text>
                    Lọc
                </Text>
                <MySelect
                    w={'100%'}
                    clearable={false}
                    defaultValue={filter}
                    onChange={(value) => setFilter(value ?? "1")}
                    data={[
                        { value: "1", label: "Tất cả hoạt động" },
                        { value: "2", label: "Hoạt động đã tổ chức" },
                        { value: "3", label: "Hoạt động không tổ chức" },
                        { value: "4", label: "Hoạt động tổ chức không theo kế hoạch" },
                    ]}
                />
            </Flex>
            <Group>
                {query.isLoading && <Text>Loading...</Text>}
                {query?.isError ? <Text>Không có dữ liệu</Text> :
                    query.data && <MyDataTable
                        enableRowSelection={true}
                        enableRowNumbers={true}
                        renderTopToolbarCustomActions={({ table }) => (
                            <Group>
                                <AQButtonCreateByImportFile
                                    hidden={!permissionStore.state.currentPermissionPage?.isCreate}
                                    setImportedData={setImportData}
                                    form={form_multiple}
                                    onSubmit={() => console.log(form_multiple.values)}
                                >
                                    Import
                                </AQButtonCreateByImportFile>
                                {permissionStore.state.currentPermissionPage?.isExport &&
                                    <AQButtonExportData
                                        isAllData={true}
                                        objectName="dsClass"
                                        data={query.data!}
                                        exportConfig={exportConfig}
                                    />
                                }
                            </Group>
                        )}
                        columns={columns}
                        data={query.data || []}
                        renderRowActions={({ row }) => {
                            if (row.original.isCompleted == true) return null
                            return <MyCenterFull>
                                <Group>
                                    <MyButtonCreate
                                        onSubmit={async () => await service_event.eventCompleted({ eventId: row.original.id! })}
                                        form={form_multiple}
                                        title="Xác nhận"
                                        label="Thực hiện"
                                    >
                                        <Text>
                                            Bạn có muốn thực hiện hoạt động này không ?
                                        </Text>
                                    </MyButtonCreate>
                                </Group >
                            </MyCenterFull>
                        }
                        }
                    />}
            </Group>
        </MyFlexColumn>
    );
}

