
import { service_activityPlan } from "@/api/services/service_activityPlan";
import { IActivityPlan } from "@/interfaces/activityPlan";
import { IEvent } from "@/interfaces/event";
import { utils_date_DateToDDMMYYYString } from "@/utils/date";
import { Flex, Text, Tooltip } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyCenterFull, MyDataTable, MyFlexColumn, MyHtmlWrapper } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import ActivityButtonApprove from "./ActivityButtonApprove";
import PlanningApprovalUpdateModal from "./CreateUpdate/PlanningApprovalUpdateModal";
import { Status } from "./Status";
interface Activity {
    standard?: string | null; // Changed from semester to standard
    activityName?: string | null;
    organizingUnit?: string | null;
    participatingUnit?: string | null;
    receivingUnit?: string | null;
    attendanceCode?: string | null;
    maxScore?: number | null;
    joinMinimun?: number | null;
    register?: string | null;
    startDate?: string | null;
    endDate?: string | null;
    status?: number | null;
}
export default function PlanningApprovalTable() {
    const [importData, setImportData] = useState(false);
    const form_multiple = useForm<any>({
        initialValues: {
            importedData: []
        },
    });
    const futurePlanQuery = useMyReactQuery({
        queryKey: ["futurePlan", 0],
        axiosFn: () => service_activityPlan.getExternalFuturePlan({
            standardId: 0,
            host: undefined,
            facultyId: undefined,
            searchText: "",
            startDate: undefined,
            endDate: undefined,
            pageNumber: 1,
            pageSize: 0
        })
    });


    console.log('====================================');
    console.log(futurePlanQuery.data);
    console.log('====================================');

    // const futurePlanQuery = useMyReactQuery({
    //     queryKey: ["getExternalFuturePlan"],
    //     axiosFn: () => service_activityPlan.getExternalFuturePlan({
    //         standardId: 0,
    //         host: undefined,
    //         facultyId: undefined,
    //         searchText: "",
    //         startDate: undefined,
    //         endDate: undefined,
    //         pageNumber: 1,
    //         pageSize: 0
    //     })
    // });

    const columns = useMemo<MRT_ColumnDef<IActivityPlan>[]>(() => {
        return [
            {
                header: "Điều", accessorKey: "standardCode", size: 50,

            },
            {
                header: "Hoạt động ngoại khóa", accessorKey: "name", size: 230,
                accessorFn(row) {
                    if (row.events && row.events?.length > 0) {
                        return <Text>{row.name!}</Text>;
                    }

                    return <Flex>
                        <MyHtmlWrapper html={row.name!} /><Text>{' '}<Tooltip label="Hoạt động cố định">
                            <span
                                hidden={!(row as IEvent).isRequired}
                                style={{ color: "red" }}>(*)</span>
                        </Tooltip>
                        </Text>
                    </Flex>
                },
            },
            { header: "Đơn vị tổ chức", accessorKey: "hostName" },
            { header: "Đơn vị ghi nhận", accessorKey: "reviewedName", size: 190 },
            { header: "Đơn vị công nhận", accessorKey: "completedName", size: 210 },
            { header: "Địa điểm tổ chức", accessorKey: "addressName" },
            { header: "SLSV dự kiến", accessorKey: "quantity" },
            { header: "Điểm tối đa", accessorKey: "maxPoint", size: 160, },
            { header: "Điểm trừ", accessorKey: "minPoint", size: 160 },
            { header: "Đối tượng SV", accessorKey: "facultyName" },
            {
                header: "Từ ngày", accessorKey: "startDate",
                accessorFn(originalRow) {
                    if (!originalRow.startDate) {
                        return '';
                    }
                    return utils_date_DateToDDMMYYYString(new Date(originalRow.startDate!));
                },
            },
            {
                header: "Đến ngày", accessorKey: "endDate",
                accessorFn(originalRow) {
                    if (!originalRow.endDate) {
                        return '';
                    }
                    return utils_date_DateToDDMMYYYString(new Date(originalRow.endDate!));
                },
            },
            {
                header: "Trạng thái duyệt", accessorKey: "approvalStatus",
                accessorFn(row) {
                    return <Status status={row.approvalStatus || 0} />
                }
            },
        ]
    }, [])

    const filteredData = useMemo(() => {
        return (futurePlanQuery.data || []).filter((row) => {
            // Only include rows where isRequired is false or undefined
            const isRowRequired = (row as IEvent).isRequired;
            return !isRowRequired;
        }).map((row) => ({
            ...row,
            // Optionally filter sub-rows (events) if they also have isRequired
            events: row.events?.filter((event) => !(event as IEvent).isRequired) || []
        }));
    }, [futurePlanQuery.data,]);

    if (futurePlanQuery.isLoading) return "Loading...";
    if (futurePlanQuery.isError) return "Có lỗi đã xảy ra";

    return (
        <MyFlexColumn style={{ paddingTop: '10px' }}>
            <MyDataTable
                initialState={{
                    showColumnFilters: false,
                    pagination: { pageIndex: 0, pageSize: 30 },
                    sorting: [{ id: "standardCode", desc: false },],
                    columnVisibility: { modifiedFullName: false, modifiedBy: false },
                    expanded: true
                }}
                enableRowSelection={false}
                enableRowNumbers={true}
                enableExpanding={true}
                enableExpandAll={true}

                columns={columns}
                data={filteredData}
                renderRowActions={({ row }) => {
                    if (!row.original.events) {
                        return (
                            <MyCenterFull>
                                <PlanningApprovalUpdateModal values={row.original} futurePlanId={row.original.id!} />
                                <ActivityButtonApprove eventId={row.original.id || 0} value={row.original} />
                            </MyCenterFull>
                        )
                    }
                }}
                getSubRows={(row) => row.events as IActivityPlan[] || []
                }
            >
            </MyDataTable>
        </MyFlexColumn>
    )
}