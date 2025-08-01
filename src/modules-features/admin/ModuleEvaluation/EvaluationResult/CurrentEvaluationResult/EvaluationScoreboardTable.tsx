"use client";

import { service_activityPlan } from "@/api/services/service_activityPlan";
import { service_faculty } from "@/api/services/service_faculty";
import { service_ranking } from "@/api/services/service_ranking";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { IReportCurrentPlan } from "@/interfaces/ranking";
import { Grid, Paper, Text } from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import {
  MyButtonPrintTablePDF,
  MyCenterFull,
  MyDataTable,
  MyTextInput
} from "aq-fe-framework/components";
import { MySelect } from "aq-fe-framework/core";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import EvaluationScoreboardButtonModal from "./EvaluationScoreboardButtonModal";

export default function EvaluationScoreboardTable() {
  const permissionStore = useStore_Permission();
  const [selectedActivityPlanId, setSelectedActivityPlanId] = useState<number | null>(null);
  const [selectedFacultyId, setSelectedFacultyId] = useState<number | null>(null);
  const [searchText, setSearchText] = useState<string>("");
  const [debouncedSearch] = useDebouncedValue(searchText, 500);

  const queryActivityPlan = useMyReactQuery({
    queryKey: ["activityPlan"],
    axiosFn: () => service_activityPlan.getActivityPlans(),
    options: {
      refetchOnWindowFocus: false,
    }
  });
  const queryFaculty = useMyReactQuery({
    queryKey: ["faculty"],
    axiosFn: () => service_faculty.getAll(),
    options: {
      refetchOnWindowFocus: false,
    }
  })

  const queryReportCurrentPlan = useMyReactQuery({
    queryKey: ["F_skr3ibfnab_Read_ReportCurrentPlan", `${selectedFacultyId}_${debouncedSearch}_${selectedActivityPlanId}`],
    axiosFn: () => service_ranking.getReportCurrentPlan({
      facultyId: selectedFacultyId,
      name: debouncedSearch || null,
      activityPlanId: selectedActivityPlanId,
    }),
    options: {
      refetchOnWindowFocus: false,
    }
  });


  const columns = useMemo<MRT_ColumnDef<IReportCurrentPlan>[]>(
    () => [
      { header: "Mã sinh viên", accessorKey: "studentCode" },
      { header: "Tên sinh viên", accessorKey: "studentName" },
      { header: "Khoa" },
      { header: "Điểm SV tự đánh giá", accessorKey: "studentRankingPoint" },
      {
        header: "Xem Bảng điểm",
        Cell: ({ row }) => (
          <MyCenterFull>
            <EvaluationScoreboardButtonModal
              reportCurrentPlan={row.original}
            />
          </MyCenterFull>
        ),
      },
    ],
    []
  );

  const printConfig = {
    fields: [
      { header: "Mã sinh viên", fieldName: "studentCode" },
      { header: "Tên sinh viên", fieldName: "studentName" },
      { header: "Khoa", fieldName: "" },
      { header: "Điểm SV tự đánh giá", fieldName: "studentRankingPoint" },
    ],
    title: "Kết quả đánh giá rèn luyện",
    showRowNumbers: true,
  };

  const renderFilterBar = () => {

    return (
      <Paper p={10} style={{ borderRadius: 10 }}>
        <Grid gutter="md">
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
            <MySelect
              data={queryActivityPlan.data?.map((activityPlan) => ({
                value: activityPlan.id?.toString() ?? "",
                label: activityPlan.name?.toString() ?? "",
              }))}
              label="Năm học học kì"
              placeholder="Chọn năm học học kì"
              value={selectedActivityPlanId?.toString()}
              onChange={(value) => setSelectedActivityPlanId(value ? Number(value) : null)}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
            <MySelect
              data={queryFaculty.data?.map((activityPlan) => ({
                value: activityPlan.id?.toString() ?? "",
                label: activityPlan.name?.toString() ?? "",
              }))}
              label="Khoa"
              placeholder="Chọn khoa"
              value={selectedFacultyId?.toString()}
              onChange={(value) => setSelectedFacultyId(value ? Number(value) : null)}
              renderOption={(item) => {
                const facultyId = item.option.value;
                const faculty = queryFaculty.data?.find(
                  (faculty) => faculty.id?.toString() === facultyId
                );
                return (
                  <MyFlexColumn gap="0">
                    <Text>{faculty?.name}</Text>
                    <Text fw="bold">{faculty?.code}</Text>
                  </MyFlexColumn>
                );
              }}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
            <MyTextInput
              label="Sinh viên"
              placeholder="Nhập mã hoặc tên sinh viên"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </Grid.Col>
        </Grid>
      </Paper>
    );
  };

  const renderTable = () => {

    return (
      <MyDataTable
        columns={columns}
        isLoading={queryActivityPlan.isLoading}
        isError={queryActivityPlan.isError}
        data={queryReportCurrentPlan.data || []}
        renderTopToolbarCustomActions={() => (
          <>
            {permissionStore.state.currentPermissionPage?.isPrint &&
              <MyButtonPrintTablePDF
                printConfig={printConfig}
                data={queryReportCurrentPlan.data || []}
              >In</MyButtonPrintTablePDF>
            }
          </>
        )
        }
      />
    );
  };

  return (
    <MyFlexColumn>
      {renderFilterBar()}
      {renderTable()}
    </MyFlexColumn>
  );
}