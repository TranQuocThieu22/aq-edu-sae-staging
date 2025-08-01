"use client";
import { service_academicYear } from "@/api/services/service_academicYear";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { IAcademicYear } from "@/interfaces/academicYear";
import { IActivityPlan } from "@/interfaces/activityPlan";
import { utils_date_DateToDDMMYYYYHHMMString } from "@/utils/date";
import { Button, Center } from "@mantine/core";
import { IconCircleCheck, IconHexagonPlus, IconPlus } from "@tabler/icons-react";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo } from "react";
import AcademicYearCreateButton from "./AcademicYearCreateButton";
import AcademicYearDeleteButton from "./AcademicYearDeleteButton";
import AcademicYearUpdateButton from "./AcademicYearUpdateButton";
import SemesterDeleteButton from "./SemesterDeleteButton";
import SemesterUpdateButton from "./SemesterUpdateButton";

export default function AcademicYearTable() {

    const permissionStore = useStore_Permission()

    const academicYear = useMyReactQuery({
        queryKey: ["academicYear"],
        axiosFn: service_academicYear.getAll,
    })
    const activityPlanColumns = useMemo<MRT_ColumnDef<IActivityPlan>[]>(() => [
        { header: "Mã NHHK", accessorKey: "code" },
        { header: "Năm học học kỳ", accessorKey: "name" },
        {
            header: "Hiện hành",
            accessorKey: "isCurrent", Cell: ({ cell }) => (cell.getValue() === true
                ? <Center>
                    <IconCircleCheck style={{ width: "30px", height: "30px", justifyContent: 'center' }} color="blue" />
                </Center>
                : "")
        },
        {
            header: "Ngày bắt đầu",
            accessorKey: "startDate",
            accessorFn: (row) => row.startDate ? utils_date_DateToDDMMYYYYHHMMString(new Date(row.startDate)) : ""
        },
        {
            header: "Ngày kết thúc",
            accessorKey: "endDate",
            accessorFn: (row) => row.endDate ? utils_date_DateToDDMMYYYYHHMMString(new Date(row.endDate)) : ""
        },
    ], []);

    const columns = useMemo<MRT_ColumnDef<IAcademicYear>[]>(() => [
        { header: "Mã", accessorKey: "code" },
        { header: "Năm", accessorKey: "name" },
        { header: "Số học kỳ trong năm", accessorKey: "numberOfSemester" },
        {
            header: "Học kỳ hiện tại", accessorKey: "isCurrent", Cell: ({ cell }) => (cell.getValue() === true
                ? <Center>
                    <IconCircleCheck style={{ width: "30px", height: "30px", justifyContent: 'center' }} color="blue" />
                </Center>
                : "")
        },
        {
            header: "Khởi tạo", accessorKey: "create", Cell: () => <Button variant="outline" leftSection={<IconHexagonPlus />} >
                Tạo mới
            </Button >
        },
        {
            header: "Khởi tạo bổ sung", accessorKey: "addAdditional", Cell: () => <Button variant="outline" leftSection={<IconPlus />}>
                Tạo bổ sung
            </Button>
        },
    ], []);
    if (academicYear.isLoading) return "Loading...";
    if (academicYear.isError) return "Đã xảy ra lỗi khi tải dữ liệu";

    return (
        <MyFlexColumn>
            <MyFieldset title={`Danh mục năm học - học kỳ`}>
                <MyDataTable
                    enableExpanding={true}
                    enableExpandAll={true}
                    enableRowNumbers={true}
                    renderTopToolbarCustomActions={({ table }) => (
                        <AcademicYearCreateButton />
                    )}
                    columns={columns}
                    data={academicYear.data || []}
                    renderRowActions={({ row }) => (
                        <MyCenterFull>
                            <AcademicYearUpdateButton data={row.original} />
                            <AcademicYearDeleteButton code={row.original.code!} id={row.original.id!} />
                        </MyCenterFull>
                    )}
                    renderDetailPanel={
                        ({ row }) => <MyDataTable
                            columns={activityPlanColumns}
                            data={row.original.activityPlanInfos || []}
                            renderTopToolbarCustomActions={({ table }) => (
                                permissionStore.state.currentPermissionPage?.isCreate && (
                                    <AcademicYearCreateButton />
                                )
                            )}
                            renderRowActions={({ row }) => (
                                <MyCenterFull>
                                    <SemesterUpdateButton data={row.original} />
                                    <SemesterDeleteButton id={row.original.id!} />
                                </MyCenterFull>
                            )
                            }
                        />}
                />
            </MyFieldset>
        </MyFlexColumn>
    );
}