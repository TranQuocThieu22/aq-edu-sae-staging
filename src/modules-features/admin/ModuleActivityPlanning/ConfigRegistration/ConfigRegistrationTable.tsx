"use client";

import { service_classActivityPlan } from "@/api/services/service_classActivityPlan";
import { IClassActivityPlan } from "@/interfaces/classActivityPlan";
import useS_Shared_ActivityPlan from "@/shared/ActivityPlan/useS_Shared_ActivityPlan";
import { AQButtonExportData, MyButton, MyDataTable, MyFieldset } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { U0DateToDDMMYYYString } from "aq-fe-framework/utils";
import { MRT_ColumnDef, MRT_PaginationState } from "mantine-react-table";
import { useMemo, useState } from "react";
import ConfigRegistrationDeleteList from "./ConfigRegistrationCRUD/ConfigRegistrationDeleteList";
import ConfigRegistrationImport from "./ConfigRegistrationCRUD/ConfigRegistrationImport";
import ConfigRegistrationUpdate from "./ConfigRegistrationCRUD/ConfigRegistrationUpdate";

export default function ConfigRegistrationTable() {

  const activityPlanStore = useS_Shared_ActivityPlan();
  const [pagination, setPagination] = useState<MRT_PaginationState>({
    pageIndex: 0,
    pageSize: 25,
  });

  const ClassActivityPlanQuery = useMyReactQuery({
    queryKey: ["ClassActivityPlanQuery", activityPlanStore.state.ActivityPlan?.id, pagination.pageIndex, pagination.pageSize],
    axiosFn: () => service_classActivityPlan.getByActivityPlan({
      activityPlanId: activityPlanStore.state.ActivityPlan?.id ?? 0,
      cols: "Class,Majors",
      pageNumber: pagination.pageIndex + 1,
      pageSize: pagination.pageSize,
    }),
  });


  // Map data cho export
  const mappedDataForExport = useMemo(() => {
    return (ClassActivityPlanQuery.data || []).map(item => ({
      classCode: item.class?.code || "N/A",
      className: item.class?.name || "N/A",
      majorsCode: item.class?.majors?.code || "N/A",
      academicYear: activityPlanStore.state.ActivityPlan?.name || "N/A",
      startRegistration: item.startRegistration ? U0DateToDDMMYYYString(new Date(item.startRegistration)) : "Chưa gán",
      endRegistration: item.endRegistration ? U0DateToDDMMYYYString(new Date(item.endRegistration)) : "Chưa gán",
    }));
  }, [ClassActivityPlanQuery.data, activityPlanStore.state.ActivityPlan?.name]);

  const exportConfig = {
    fields: [
      { fieldName: "classCode", header: "Mã lớp" },
      { fieldName: "className", header: "Tên lớp" },
      { fieldName: "majorsCode", header: "Mã ngành" },
      { fieldName: "academicYear", header: "Năm học học kỳ" },
      { fieldName: "startRegistration", header: "Ngày bắt đầu đăng ký" },
      { fieldName: "endRegistration", header: "Ngày kết thúc đăng ký" },
    ],
  };

  const columns = useMemo<MRT_ColumnDef<IClassActivityPlan>[]>(() => [
    {
      header: "Mã lớp",
      accessorFn: (row) => row.class?.code,
      id: "classCode",
    },
    {
      header: "Tên lớp",
      accessorFn: (row) => row.class?.name,
      id: "className",
    },
    {
      header: "Mã ngành",
      accessorFn: (row) => row.class?.majors?.code,
      id: "majorsCode",
    },
    // NOTE: Chưa có
    // {
    //   header: "Mã khối",
    //   accessorFn: (row) => row.class?. ,
    //   id: "",
    // },
    {
      header: "Năm học học kỳ",
      accessorFn: () => activityPlanStore.state.ActivityPlan?.name,
      id: "academicYear",
    },
    {
      header: "Ngày bắt đầu đăng ký",
      accessorKey: "startRegistration",
      id: "startRegistration",
      columnDefType: 'display',
      enableColumnPinning: true,
      Cell: ({ cell }) => {
        const date = cell.getValue() as Date;
        return date ? U0DateToDDMMYYYString(new Date(date)) : "Chưa gán";
      },
    },
    {
      header: "Ngày kết thúc đăng ký",
      accessorKey: "endRegistration",
      id: "endRegistration",
      columnDefType: 'display',
      enableColumnPinning: true,
      Cell: ({ cell }) => {
        const date = cell.getValue() as Date;
        return date ? U0DateToDDMMYYYString(new Date(date)) : "Chưa gán";
      },
    },
  ], [activityPlanStore.state.ActivityPlan?.name]);


  return (
    <MyFieldset
      title="Danh sách lớp học kỳ"
    >
      <MyDataTable
        columns={columns}
        enableRowSelection={true}
        enableColumnPinning={true}
        enablePagination={true}
        initialState={{
          columnPinning: {
            right: ['startRegistration', 'endRegistration']
          }
        }}
        state={{ pagination }}
        onPaginationChange={setPagination}
        renderTopToolbarCustomActions={({ table }) => {
          return (
            <>
              <MyButton crudType="save" >Lưu</MyButton>
              <ConfigRegistrationImport data={table.getSelectedRowModel().rows.map((row) => row.original)} />
              <AQButtonExportData
                isAllData={true}
                objectName="Danh_sach_lop_hoc_ky"
                data={mappedDataForExport}
                exportConfig={exportConfig}
              />
              <ConfigRegistrationDeleteList data={table.getSelectedRowModel().rows.map((row) => row.original)} />
              <ConfigRegistrationUpdate data={table.getSelectedRowModel().rows.map((row) => row.original)} disabled={table.getSelectedRowModel().rows.length !== 1} />
            </>
          )
        }}
        data={ClassActivityPlanQuery.data ?? []}
      />
    </MyFieldset>
  );
}
