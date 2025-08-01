'use client';

import { service_activityPlan } from "@/api/services/service_activityPlan";
import CheckDuplicatePlanButton from "@/components/Prototype/Button/CheckDuplicatePlanButton";
import { IEvent } from "@/interfaces/event";
import useS_Shared_ActivityPlan from "@/shared/ActivityPlan/useS_Shared_ActivityPlan";
import { Flex, Group, Text, Tooltip } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyCenterFull, MyCheckbox, MyDataTable, MyHtmlWrapper } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import ActivityButtonCreate from "./ActivityButtonCreate";
import ActivityButtonDelete from "./ActivityButtonDelete";
import ActivityButtonUpdate from "./ActivityButtonUpdate";
import DeploymentDeployCalendar from "./DeploymentDeployCalendar";

export default function DeploymentDeployTable({ standardId }: { standardId?: number }) {
    const [importData, setImportData] = useState(false);
    const isRequiredHidden = useState<boolean>(true);
    const activityPlanStore = useS_Shared_ActivityPlan();

    const form_multiple = useForm<any>({
        initialValues: {
            importedData: []
        },
    });

    const query = useMyReactQuery({
        queryKey: ["planActivityInit", standardId, activityPlanStore.state.ActivityPlan?.id],
        axiosFn: () => service_activityPlan.getPlanActivityInit({
            standardId: standardId ? standardId : undefined,
            host: undefined,
            facultyId: undefined,
            searchText: undefined,
            startDate: undefined,
            endDate: undefined,
            activityPlanId: activityPlanStore.state.ActivityPlan?.id ?? 0,
        })
    });
    // Định nghĩa cột của bảng
    const columns = useMemo<MRT_ColumnDef<IEvent>[]>(() => [
        { header: "Điều", accessorKey: "standardCode", size: 100 },
        {
            header: "Hoạt động ngoại khóa",
            accessorKey: "name",
            size: 300,
            accessorFn: (row) => (
                <Flex>
                    <MyHtmlWrapper html={row.name!} />
                    <Text>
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
        { header: "Địa điểm tổ chức", accessorKey: "addressName" },
        { header: "SLSV dự kiến", accessorKey: "quantity", size: 150, },
        { header: "Điểm tối đa", accessorKey: "maxPoint", size: 150, },
        {
            header: "Điểm trừ", accessorKey: "null",
            size: 150,
            accessorFn: (row) => 0
        },
        { header: "Đối tượng SV", accessorKey: "facultyName", size: 150, },
        { header: "SLSV đã đăng ký", accessorKey: "registrationCount", size: 150, },
        { header: "SLSV tham gia", accessorKey: "participationCount", size: 150, },
        {
            header: "Từ ngày",
            accessorKey: "startDate",
            size: 150,
            accessorFn: (row) => {
                const date = new Date(row.startDate!);
                return date.toLocaleDateString("vi-VN") + " " + date.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
            }
        },
        {
            header: "Đến ngày",
            size: 150,
            accessorKey: "endDate",
            accessorFn: (row) => {
                const date = new Date(row.endDate!);
                return date.toLocaleDateString("vi-VN") + " " + date.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
            }
        },
        { header: "Người cập nhật", accessorKey: "nguoiCapNhat" },
        {
            header: "Ngày cập nhật",
            accessorKey: "ngayCapNhat",
            // accessorFn: (row) => utils_date_DateToDDMMYYYString(new Date(row.ngayCapNhat!)),
        }
    ], []);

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

    const filteredData = useMemo(() => {
        if (!isRequiredHidden[0]) {
            return query.data?.events || [];
        }

        return (query.data?.events || []).filter((row) => {
            const isRowRequired = (row as IEvent).isRequired;
            return !isRowRequired;
        })
    }, [query?.data, isRequiredHidden[0]]);

    if (query.isLoading) return <MyCenterFull>Đang tải dữ liệu...</MyCenterFull>
    if (query.isError) return <MyCenterFull>Không có dữ liệu...</MyCenterFull>

    return (
        <>
            <MyDataTable
                initialState={{
                    showColumnFilters: false,
                    sorting: [{ id: "standardCode", desc: false },],
                    expanded: true,
                }}
                enableRowSelection={true}
                enableRowNumbers={true}
                columns={columns}
                data={filteredData || []}
                renderTopToolbarCustomActions={({ table }) => (
                    <Group>
                        <ActivityButtonCreate />
                        <CheckDuplicatePlanButton />
                        <MyCheckbox
                            label={'Ẩn hoạt động bắt buộc'}
                            checked={isRequiredHidden[0]}
                            onChange={(e) => isRequiredHidden[1](e.target.checked)}
                        />
                    </Group>
                )}
                renderRowActions={({ row }) => (
                    <MyCenterFull>
                        <ActivityButtonUpdate data={row.original} />
                        <ActivityButtonDelete code={row.original.code!} id={row.original.id!} />
                    </MyCenterFull>
                )}
            />
            <DeploymentDeployCalendar
                data={query.data?.events || []}
                isRequiredHidden={isRequiredHidden[0]}
            />
        </>

    );
}

