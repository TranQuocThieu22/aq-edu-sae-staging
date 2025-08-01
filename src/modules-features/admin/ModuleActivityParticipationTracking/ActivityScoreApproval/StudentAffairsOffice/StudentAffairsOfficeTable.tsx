"use client";

import { service_event } from "@/api/services/service_event";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import MyCheckbox from "@/components/Checkbox/MyCheckbox";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import { IEvent } from "@/interfaces/event";
import { Flex, Group, Text, Tooltip } from "@mantine/core";
import { MyFieldset, MyHtmlWrapper } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import F_suolx67e8o_Approve from "./ApproveButton";
import EventProofModal from "./EventProofModal";
import StudentButtonUpdateList from "./StudentButtonUpdateList";
import StudentsActivityRegistrationTable from "./StudentsActivityRegistrationTable";

export default function StudentAffairsOfficeTable() {
    const permissionStore = useStore_Permission()
    const isRequiredHidden = useState<boolean>(true);

    const query_Event_EventOnPlan = useMyReactQuery({
        queryKey: ["getEventOnPlan"],
        axiosFn: () => service_event.getEventOnPlan({
            standardId: undefined,
            host: 0,
            facultyId: 0,
            startDate: undefined,
            endDate: undefined,
            isOrganization: false,
        })
    })

    // Định nghĩa cột của bảng
    const columns = useMemo<MRT_ColumnDef<IEvent>[]>(() => [
        { header: "Điều", accessorKey: "standardCode", size: 100 },
        {
            header: "Tên sự kiện",
            accessorKey: "name",
            size: 300,
            accessorFn: (row) => (
                <Flex>
                    <MyHtmlWrapper html={row.name!} />
                    <Text>{" "}
                        <Tooltip label="Hoạt động cố định">
                            <span
                                hidden={!(row as IEvent).isRequired}
                                style={{ color: "red" }}>(*)</span>
                        </Tooltip>
                    </Text>
                </Flex>
            )
        },
        { header: "Đơn vị tổ chức", accessorKey: "hostName" },
        { header: "Đơn vị ghi nhận", accessorKey: "reviewdName" },
        { header: "Đơn vị công nhận", accessorKey: "completedName" },
        {
            header: "Điểm tối đa", accessorKey: "maxPoint", size: 150,
            accessorFn: (row) => {
                return (
                    <MyCenterFull>
                        <Text size="sm">{row.maxPoint}</Text>
                    </MyCenterFull>
                )
            }
        },
        {
            header: "Điểm trừ", accessorKey: "null",
            size: 150,
            accessorFn:
                (row) => {
                    return (
                        <MyCenterFull>
                            <Text size="sm">{0}</Text>
                        </MyCenterFull>
                    )
                }
        },
        {
            header: "Trạng thái",
            accessorKey: "isCompleted",
            size: 150,
            accessorFn: (row) =>
                <MyCenterFull >
                    <MyCheckbox
                        checked={row.isCompleted}
                        size="sm"
                        onChange={() => { }}
                    />
                </MyCenterFull>
        },
        {
            header: "SLSV đã đăng ký", accessorKey: "registrationCount", size: 150,
            accessorFn: (row) => {
                return (
                    <MyCenterFull >
                        <StudentsActivityRegistrationTable eventValue={row} iconType="number" />
                    </MyCenterFull>
                )
            }
        },
        {
            header: "SLSV tham gia", accessorKey: "participationCount", size: 150,
            accessorFn: (row) => {
                return (
                    <MyCenterFull >
                        <StudentButtonUpdateList eventValue={row} iconType="number" />
                    </MyCenterFull>
                )
            }

        },
        {
            header: "Xem minh chứng",
            accessorKey: "proofPath",
            size: 150,
            enableSorting: false,
            mantineTableBodyCellProps: { style: { textAlign: "center" } },
            accessorFn: (row) =>
                row.proofPath == null ? "" : <EventProofModal filePath={row.proofPath} />,
        },

        {
            header: "Người cập nhật", accessorKey: "nguoiCapNhat",
        },
        {
            header: "Ngày cập nhật",
            accessorKey: "ngayCapNhat",
            // accessorFn: (row) => utils_date_DateToDDMMYYYString(new Date(row.ngayCapNhat!)),
        }
    ], []);

    const filteredData = useMemo(() => {
        if (!isRequiredHidden[0]) {
            return query_Event_EventOnPlan.data || [];
        }

        return (query_Event_EventOnPlan.data || []).filter((row) => {
            const isRowRequired = (row as IEvent).isRequired;
            return !isRowRequired;
        });
    }, [query_Event_EventOnPlan.data, isRequiredHidden[0]]);

    const exportConfig = {
        fields: [
            { fieldName: "standardCode", header: "Điều" },
            { fieldName: "name", header: "Tên sự kiện" },
            { fieldName: "hostName", header: "Đơn vị tổ chức" },
            { fieldName: "reviewdName", header: "Đơn vị ghi nhận" },
            { fieldName: "completedName", header: "Đơn vị công nhận" },
            { fieldName: "maxPoint", header: "Điểm tối đa" },
            { fieldName: "minPoint", header: "Điểm trừ" },
            { fieldName: "registrationCount", header: "SLSV đã đăng ký" },
            { fieldName: "participationCount", header: "SLSV tham gia" },
            { fieldName: "nguoiCapNhat", header: "Người cập nhật" },
            { fieldName: "ngayCapNhat", header: "Ngày cập nhật" }
        ],
    };

    const printConfig = {
        fields: [
            { fieldName: "standardCode", header: "Điều", },
            { fieldName: "name", header: "Tên sự kiện", },
            { fieldName: "hostName", header: "Đơn vị tổ chức" },
            { fieldName: "completedName", header: "Đơn vị ghi nhận" },
            { fieldName: "reviewdName", header: "Đơn vị công nhận" },
            { fieldName: "maxPoint", header: "Điểm tối đa" },
            { fieldName: "isCompleted", header: "Trạng thái" },
        ],
        title: `Ngày in: ${new Date().toLocaleDateString()}`,

        showRowNumbers: false,
    }

    // Kiểm tra trạng thái của query
    if (query_Event_EventOnPlan.isLoading) return "Đang tải dữ liệu...";
    if (query_Event_EventOnPlan.isError) return "Không có dữ liệu...";

    return (
        <MyFieldset title={"Công nhận điểm tham gia phòng Công tác sinh viên"}>
            <MyDataTable
                enableRowSelection={true}
                enableRowNumbers={true}
                columns={columns}
                initialState={{
                    sorting: [{ id: 'standardCode', desc: false }],
                    columnVisibility: {
                        'nguoiCapNhat': false,
                        'ngayCapNhat': false,
                    }
                }}
                data={filteredData || []}
                renderTopToolbarCustomActions={() => (
                    <Group>
                        {/* {permissionStore.state.currentPermissionPage?.isPrint &&
                            <MyButtonPrintTablePDF
                                color="blue"
                                printConfig={printConfig}
                                data={(query_Event_EventOnPlan.data ?? []).sort((a, b) => {
                                    const codeA = a.standardCode ?? "";
                                    const codeB = b.standardCode ?? "";
                                    return codeA.localeCompare(codeB);
                                })}
                            >In</MyButtonPrintTablePDF>
                        } */}
                        <MyCheckbox
                            label={'Ẩn hoạt động bắt buộc'}
                            checked={isRequiredHidden[0]}
                            onChange={(e) => isRequiredHidden[1](e.target.checked)}
                        />
                    </Group>

                )}
                renderRowActions={({ row }) => (
                    <MyCenterFull>
                        {row.original.isCompleted ? <MyCheckbox checked={true} size="sm" onChange={() => { }} /> :
                            <F_suolx67e8o_Approve id={Number(row.original.id)} />
                        }
                    </MyCenterFull>
                )}
            />
        </MyFieldset>

    );
}

