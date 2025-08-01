'use client';
import { service_event } from "@/api/services/service_event";
import { service_standard } from "@/api/services/service_standard";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import MyHtmlWrapper from "@/components/Layouts/HtmlWrapper/MyHtmlWrapper";
import { IEvent } from "@/interfaces/event";
import { Button, Flex, Group, Tabs, Text } from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconTrash } from "@tabler/icons-react";
import { AQButtonCreateByImportFile, AQButtonExportData } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import F_xawveu4zfc_Create from "./MandatoryActivityCatalogButtonCreate";
import F_xawveu4zfc_Delete from "./MandatoryActivityCatalogButtonDelete";
import F_xawveu4zfc_Update from "./MandatoryActivityCatalogButtonUpdate";

export default function MandatoryActivityCatalogTable() {
    const [selectedStandardId, setSelectedStandardId] = useState<string | null>(null);
    const permissionStore = useStore_Permission()
    const standardQuery = useMyReactQuery({
        queryKey: ["MandatoryActivityCatalogTable_Standard_GetAll"],
        axiosFn: () => service_standard.getAll(),
    });

    const eventRequiredQuery = useMyReactQuery({
        queryKey: ["getEventRequired", selectedStandardId],
        axiosFn: () => service_event.getEventRequired({
            standardId: selectedStandardId ? parseInt(selectedStandardId) : undefined,
            pageNumber: 1,
            pageSize: 0,
        }),
    });

    const handleTabChange = (value: string | null) => {
        setSelectedStandardId(value);
    };

    const [importData, setImportData] = useState(false);

    const form_mutiple = useForm<any>({
        initialValues: {
            inporteData: [],
        },
    });

    const fixedActivityPointRate = useMemo(() => {
        if (eventRequiredQuery.isSuccess && Array.isArray(eventRequiredQuery.data)) {
            return eventRequiredQuery.data.reduce((sum, event: IEvent) => sum + (event.maxPoint ?? 0), 0);
        }
        return 0;
    }, [eventRequiredQuery.data, eventRequiredQuery.isSuccess]);

    const exportconfig = {
        fields: [
            {
                fieldName: "standardCode",
                header: "Điều"
            },
            {
                fieldName: "code",
                header: "Mã hoạt động"
            },
            {
                fieldName: "name",
                header: "Hoạt động cố định",

            },
            {
                fieldName: "hostName",
                header: "Đơn vị tổ chức"
            },
            {
                fieldName: "reviewdName",
                header: "Đơn vị ghi nhận"
            },
            {
                fieldName: "completedName",
                header: "Đơn vị công nhận"
            },
            {
                fieldName: "maxPoint",
                header: "Điểm tối đa"
            },
            {
                fieldName: "minPoint",
                header: "Điểm trừ"
            }
        ]
    }
    const columns = useMemo<MRT_ColumnDef<IEvent>[]>(
        () => [
            {
                accessorKey: "standardCode",
                header: "Điều",
            },
            {
                accessorKey: "code",
                header: "Mã hoạt động",
            },
            {
                accessorKey: "name",
                header: "Hoạt động cố định",
                accessorFn: (row) => {
                    return <MyHtmlWrapper html={row.name || ""} />
                }
            },
            {
                accessorKey: "hostName",
                header: "Đơn vị tổ chức",
            },
            {
                accessorKey: "reviewdName",
                header: "Đơn vị ghi nhận",
            },
            {
                accessorKey: "completedName",
                header: "Đơn vị công nhận",
            },
            {
                accessorKey: "maxPoint",
                header: "Điểm tối đa",
            },
            {
                accessorKey: "minusPoint",
                header: "Điểm trừ",
                accessorFn: (row) => 0
            }
        ],
        []
    );

    // xử lí trạng thái dữ liệu
    if (eventRequiredQuery.isLoading) return "đang tải dữ liệu";
    if (eventRequiredQuery.isError) return "không có dữ liệu";

    return (
        <MyFieldset title={"Danh mục hoạt động bắt buộc"}>
            <Tabs value={selectedStandardId} onChange={handleTabChange}>
                <Tabs.List>
                    <Tabs.Tab key="all" value={"null"}>Tất cả các điều</Tabs.Tab>
                    {standardQuery.isSuccess && Array.isArray(standardQuery.data) &&
                        standardQuery.data.map((item, index) => (
                            <Tabs.Tab key={item.id} value={item.id ? item.id.toString() : ""} >
                                Điều {index + 1}
                            </Tabs.Tab>
                        ))}
                </Tabs.List>
            </Tabs>

            {selectedStandardId !== "null" && selectedStandardId !== null && standardQuery.isSuccess && standardQuery.data && (
                <Flex mt={10} direction="column" bg="#cff4fc" style={{ padding: "10px", border: "1px solid #a6ebfa", borderRadius: "5px", marginBottom: "10px" }}>
                    <Flex direction="row" gap={6}>
                        <Text size="sm" fw={600} c="#055160">Điều: </Text>
                        <Text c="#055160" size="sm">
                            {standardQuery.data.find((item) => item.id && item.id.toString() === selectedStandardId)?.name || ""}
                        </Text>
                    </Flex>
                    <Flex direction="row" gap={6}>
                        <Text size="sm" fw={600} c="#055160">Điểm: </Text>
                        <Text c="#055160" size="sm">
                            {standardQuery.data.find((item) => item.id && item.id.toString() === selectedStandardId)?.maxPoint || ""}
                        </Text>
                    </Flex>
                    <Flex direction="row" gap={6}>
                        <Text size="sm" fw={600} c="#055160">Tỉ lệ điểm hoạt động cố định: </Text>
                        <Text c="#055160" size="sm">
                            {fixedActivityPointRate}/{standardQuery.data.find((item) => item.id && item.id.toString() === selectedStandardId)?.maxPoint || ""}</Text>
                    </Flex>
                </Flex>
            )}

            <MyFlexColumn>
                <MyDataTable
                    enableRowSelection={true}
                    enableRowNumbers={true}
                    renderTopToolbarCustomActions={({ table }) => {
                        return (
                            <>
                                <Group>
                                    <F_xawveu4zfc_Create />
                                    {permissionStore.state.currentPermissionPage?.isCreate && <AQButtonCreateByImportFile setImportedData={setImportData} form={form_mutiple} onSubmit={() => {
                                        console.log(form_mutiple.values);

                                    }} >s</AQButtonCreateByImportFile>}
                                    {
                                        permissionStore.state.currentPermissionPage?.isExport &&
                                        <AQButtonExportData
                                            isAllData={true}
                                            objectName="hddmbb"
                                            data={eventRequiredQuery.data || []}

                                            exportConfig={exportconfig}
                                        />}
                                    <Button
                                        hidden={!permissionStore.state.currentPermissionPage?.isDelete}
                                        color="red" leftSection={<IconTrash />}>Xóa</Button>
                                </Group>
                            </>
                        )
                    }}
                    initialState={{
                        sorting: [{ id: 'standardCode', desc: false }]
                    }}
                    columns={columns}
                    data={eventRequiredQuery.data || []}
                    renderRowActions={({ row }) => {
                        return (
                            <MyCenterFull>
                                <F_xawveu4zfc_Update values={row.original} />
                                <F_xawveu4zfc_Delete code={row.original.code!} id={row.original.id!} />
                            </MyCenterFull>
                        )
                    }}
                />
            </MyFlexColumn>
        </MyFieldset>
    );
}