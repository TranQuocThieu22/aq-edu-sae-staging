'use client'
import { service_event } from "@/api/services/service_event";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import MyCheckbox from "@/components/Checkbox/MyCheckbox";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import useS_Shared_ActivityPlan from "@/shared/ActivityPlan/useS_Shared_ActivityPlan";
import { Flex, Group, Text, Tooltip } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyHtmlWrapper } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import {
    IStudentAffairsParticipationEventInfoViewModel
} from "./interfaces/IStudentAffairsParticipationViewModel";
import StudentAffairsButtonUpdate from "./StudentAffairsButtonUpdate";
import StudentAffairsGenerateQR from "./StudentAffairsGenerateQR";
import StudentAffairsImport from "./StudentAffairsImport";
import StudentAffairsRegistrationList from "./StudentAffairsRegistrationList";
import StudentAffairsUploadProofFile from "./StudentAffairsUploadProofFile";
import StudentAffairsViewProofFile from "./StudentAffairsViewProofFile";

export default function StudentAffairsTable() {
    const permissionStore = useStore_Permission()
    const [importData, setImportData] = useState(false);
    const isRequiredHidden = useState<boolean>(true);
    const activityPlanStore = useS_Shared_ActivityPlan();

    const form_multiple = useForm<any>({
        initialValues: {
            importedData: []
        },
    });

    const form = useForm<any>({
        initialValues: {
        },
    });

    const query_Event_EventOnPlan = useMyReactQuery({
        queryKey: ["getEventOnPlan", activityPlanStore.state.ActivityPlan?.id],
        axiosFn: () => service_event.getEventOnPlan({
            standardId: undefined,
            host: 0,
            facultyId: 0,
            startDate: undefined,
            endDate: undefined,
            isOrganization: false,
            activityPlanId: activityPlanStore.state.ActivityPlan?.id ?? 0,
        })
    })

    const columns = useMemo<MRT_ColumnDef<IStudentAffairsParticipationEventInfoViewModel>[]>(() => [
        {
            header: "Điều", accessorKey: "standardCode", size: 100,
        },
        {
            header: "Tên sự kiện",
            accessorKey: "name",
            size: 250,
            accessorFn: (row) => (
                <Flex>
                    <MyHtmlWrapper html={row.name!} />
                    <Text>
                        <Tooltip label="Hoạt động cố định">
                            <span
                                hidden={!(row as IStudentAffairsParticipationEventInfoViewModel).isRequired}
                                style={{ color: "red" }}>(*)</span>
                        </Tooltip>
                    </Text>
                </Flex>
            )
        },
        { header: "Đơn vị tổ chức", accessorKey: "hostName" },
        { header: "Đơn vị ghi nhận", accessorKey: "reviewdName" },
        { header: "Đơn vị công nhận", accessorKey: "completedName" },
        { header: "Điểm tối đa", accessorKey: "maxPoint", size: 150, },
        { header: "Điểm trừ", accessorKey: "minPoint", size: 150, },
        {
            header: "Trạng thái",
            accessorKey: "isCompleted",
            size: 150,
            accessorFn: (row) =>
                <MyCheckbox checked={row.isCompleted ?? false} onChange={() => { }} />
        },
        {
            header: "SLSV Đã đăng ký", accessorKey: "registrationCount",
            size: 150,
            accessorFn: (row) => {
                return (
                    <MyCenterFull >
                        <StudentAffairsRegistrationList eventValue={row} iconType="number" />
                    </MyCenterFull>
                )
            }
        },
        {
            header: "SLSV tham gia", accessorKey: "participationCount",
            size: 150,
            accessorFn: (row) => {
                return (
                    <MyCenterFull >
                        <StudentAffairsButtonUpdate eventValue={row} iconType="number" />
                    </MyCenterFull>
                )
            }
        },
        {
            header: "Thêm SV", accessorKey: "addStudent",
            enableSorting: false,
            size: 150,
            accessorFn: (row) => {
                return (
                    <MyCenterFull >
                        <StudentAffairsButtonUpdate eventValue={row} iconType="icon" />
                    </MyCenterFull>
                )
            }
        },
        {
            header: "Import", accessorKey: "import",
            size: 150,
            enableSorting: false,
            accessorFn: (row) => {
                return (
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        {
                            permissionStore.state.currentPermissionPage?.isCreate &&
                            <StudentAffairsImport eventId={row.id!} />
                        }

                        {/* <StudentAffairsImportParticipation eventValue={row} /> */}
                    </div>
                )
            }
        },
        {
            header: "File minh chứng", accessorKey: "fileProof",
            size: 150,
            enableSorting: false,
            accessorFn: (row) => {
                return (
                    <MyCenterFull>
                        {
                            permissionStore.state.currentPermissionPage?.isCreate &&
                            <StudentAffairsUploadProofFile eventValue={row} />
                        }
                    </MyCenterFull >
                )
            }
        },
        {
            header: "Xem minh chứng ghi nhận điểm", accessorKey: "proofPath",
            enableSorting: false,
            accessorFn: (row) => row.proofPath == null || row.proofPath == "" ? "" :
                <MyCenterFull >
                    <StudentAffairsViewProofFile eventValue={row} />
                </MyCenterFull>
        },
        {
            header: "QR code", accessorKey: "qrCode",
            enableSorting: false,
            size: 150,
            accessorFn: (row) => {
                return (
                    <MyCenterFull>
                        <StudentAffairsGenerateQR eventValue={row} />
                    </MyCenterFull >
                )
            }
        },
    ], []);

    const filteredData = useMemo(() => {
        if (!isRequiredHidden[0]) {
            return query_Event_EventOnPlan.data || [];
        }

        return (query_Event_EventOnPlan.data || []).filter((row) => {
            const isRowRequired = (row as IStudentAffairsParticipationEventInfoViewModel).isRequired;
            return !isRowRequired;
        });
    }, [query_Event_EventOnPlan.data, isRequiredHidden[0]]);

    const exportConfig = {
        fields: [
            { fieldName: "standardCode", header: "Điều" },
            { fieldName: "name", header: "Hoạt động ngoại khóa" },
            { fieldName: "hostName", header: "Đơn vị tổ chức" },
            { fieldName: "completedName", header: "Đơn vị ghi nhận" },
            { fieldName: "reviewdName", header: "Đơn vị công nhận" },
            { fieldName: "addressName", header: "Địa điểm tổ chức" },
            { fieldName: "quantity", header: "SLSV dự kiến" },
            { fieldName: "maxPoint", header: "Điểm tối đa" },
            { fieldName: "minPoint", header: "Điểm trừ" },
            { fieldName: "facultyName", header: "Đối tượng SV" },
            { fieldName: "registrationCount", header: "SLSV đã đăng ký" },
            { fieldName: "participationCount", header: "SLSV tham gia" },
            { fieldName: "nguoiCapNhat", header: "Người cập nhật" },
            { fieldName: "startDate", header: "Từ ngày", },
            { fieldName: "endDate", header: "Đến ngày", },
            { fieldName: "ngayCapNhat", header: "Ngày cập nhật", }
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

    if (query_Event_EventOnPlan.isLoading) return "Loading...";
    if (query_Event_EventOnPlan.isError) return "Đã xảy ra lỗi khi tải dữ liệu";

    return (
        <MyFlexColumn>
            <MyFieldset title={`Ghi nhận điểm tham gia - Phòng công tác sinh viên`}>
                <MyDataTable
                    enableRowSelection={true}
                    enableRowNumbers={true}
                    columns={columns}
                    data={filteredData || []}
                    renderTopToolbarCustomActions={
                        () => {
                            return (
                                <Group>
                                    {/* {
                                        permissionStore.state.currentPermissionPage?.isPrint &&
                                        <MyButtonPrintTablePDF
                                            printConfig={printConfig}
                                            data={(query_Event_EventOnPlan.data ?? []).sort((a, b) => {
                                                const codeA = a.standardCode ?? "";
                                                const codeB = b.standardCode ?? "";
                                                return codeA.localeCompare(codeB);
                                            })}
                                        >In</MyButtonPrintTablePDF>} */}
                                    <MyCheckbox
                                        label={'Ẩn hoạt động bắt buộc'}
                                        checked={isRequiredHidden[0]}
                                        onChange={(e) => isRequiredHidden[1](e.target.checked)}
                                    />
                                </Group>
                            );
                        }
                    }
                    initialState={{
                        sorting: [{ id: 'standardCode', desc: false }]
                    }}
                />
            </MyFieldset>
        </MyFlexColumn>
    )
}