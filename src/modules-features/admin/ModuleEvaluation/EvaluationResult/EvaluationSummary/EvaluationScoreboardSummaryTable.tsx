"use client";

import { service_account } from "@/api/services/service_account";
import { service_activityPlan } from "@/api/services/service_activityPlan";
import { service_faculty } from "@/api/services/service_faculty";
import { service_ranking } from "@/api/services/service_ranking";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { KEYVALUE_COLORS } from "@/constants/key-value/color";
import { IStudentRankingHistoryByStudent } from "@/interfaces/ranking";
import { Grid, Paper, Text } from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";
import { MyButtonPrintTablePDF, MyCenterFull, MyDataTable, MyTextInput } from "aq-fe-framework/components";
import { MySelect } from "aq-fe-framework/core";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { IAccount } from "aq-fe-framework/interfaces";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef, MRT_RowSelectionState } from "mantine-react-table";
import { useEffect, useMemo, useState } from "react";
import EvaluationScoreboardSummaryButtonModal from "./EvaluationScoreboardSummaryButtonModal";

export default function EvaluationScoreboardSummaryTable() {
  const permissionStore = useStore_Permission();
  const [selectedActivityPlanId, setSelectedActivityPlanId] = useState<number | undefined>(undefined);
  const [selectedFacultyId, setSelectedFacultyId] = useState<number | undefined>(undefined);
  const [searchText, setSearchText] = useState<string>("");
  const [debouncedSearch] = useDebouncedValue(searchText, 500);
  const [studentIdSelection, setStudentIdSelection] = useState<MRT_RowSelectionState>({});

  const queryActivityPlan = useMyReactQuery({
    queryKey: ["activityPlan"],
    axiosFn: () => service_activityPlan.getActivityPlans(),
    options: {
      refetchOnWindowFocus: false,
    },
  });
  const queryFaculty = useMyReactQuery({
    queryKey: ["faculty"],
    axiosFn: () => service_faculty.getAll(),
    options: {
      refetchOnWindowFocus: false,
    },
  })

  const queryStudentList = useMyReactQuery({
    queryKey: ["students", selectedFacultyId, debouncedSearch, selectedActivityPlanId],
    axiosFn: () => service_account.getStudentList({
      facultyId: selectedFacultyId,
      name: debouncedSearch,
      planId: selectedActivityPlanId,
    }),
    options: {
      refetchOnWindowFocus: false,
    },
  });

  const selectedStudent = useMemo(() => {
    const selectedStudentKey = Object.keys(studentIdSelection)[0];
    const selectedStudentId = selectedStudentKey ? Number(selectedStudentKey) : undefined;
    return queryStudentList.data?.find((student) => student.id === selectedStudentId);
  }, [queryStudentList.data, studentIdSelection]);

  const queryHistoryByStudent = useMyReactQuery({
    queryKey: ["F_d78ab2hfsq_Read_RankingHistoryByStudent", selectedActivityPlanId, selectedStudent?.id],
    axiosFn: () => {
      return service_ranking.getHistoryByStudent({
        activityPlanId: selectedActivityPlanId,
        studentId: selectedStudent?.id ?? 0,
      })
    },
    options: {
      enabled: !!selectedStudent?.id,
      refetchOnWindowFocus: false,
    },
  });

  // Auto select toàn trường
  useEffect(() => {
    if (queryFaculty.data && queryFaculty.data.length > 0) {
      const allSchoolFaculty = queryFaculty.data.find((faculty) => faculty.name === "Toàn Trường");
      if (allSchoolFaculty) {
        setSelectedFacultyId(allSchoolFaculty.id); // Automatically select "Toàn Trường"
      } else if (!selectedFacultyId) {
        setSelectedFacultyId(queryFaculty.data[0].id);
      }
    }
  }, [queryFaculty.data]);

  // Automatically select the first student when the student list is loaded
  useEffect(() => {
    if (queryStudentList.data && queryStudentList.data.length > 0 && Object.keys(studentIdSelection).length === 0) {
      const firstStudentId = queryStudentList.data[0].id?.toString();
      if (firstStudentId) {
        setStudentIdSelection({ [firstStudentId]: true });
      }
    }
  }, [queryStudentList.data, studentIdSelection]);

  // Extract unique standardOrder values from the latest API response
  const uniqueStandardOrders = useMemo(() => {
    const orders = new Set<number>();
    queryHistoryByStudent.data?.forEach(record => {
      record.standardPoints?.forEach(point => {
        if (point.standardOrder != null) {
          orders.add(point.standardOrder);
        }
      });
    });
    return Array.from(orders).sort((a, b) => a - b); // Sort for consistent column order
  }, [queryHistoryByStudent.data]);

  const columnStudentList = useMemo<MRT_ColumnDef<IAccount>[]>(() => [
    { header: "Mã sinh viên", accessorKey: "code" },
    { header: "Tên sinh viên", accessorKey: "fullName" },
    { header: "Khoa", accessorKey: "facultyName" },
  ], [queryStudentList.data]);

  // Dynamically generate columns based on the latest API response
  const columnHistoryByStudent = useMemo<MRT_ColumnDef<IStudentRankingHistoryByStudent>[]>(() => {
    // Base columns that are always present
    const baseColumns: MRT_ColumnDef<IStudentRankingHistoryByStudent>[] = [
      { header: "Năm học học kỳ", accessorKey: "activityPlanName" },
      { header: "Tổng điểm", accessorKey: "studentRankingPoint" },
      { header: "Xếp loại", accessorKey: "rateName" },
    ];

    // Dynamic columns for each unique standardOrder (e.g., Điều 1, Điều 2, ...)
    const dynamicColumns: MRT_ColumnDef<IStudentRankingHistoryByStudent>[] = uniqueStandardOrders.map(order => ({
      header: `Điều ${order}`,
      size: 50,
      accessorFn: (row) => {
        const standardPoint = row.standardPoints?.find(point => point.standardOrder === order)?.standardPoint;
        return <MyCenterFull>{standardPoint ?? ""}</MyCenterFull>;
      },
    }));

    // Column for viewing details
    const detailColumn: MRT_ColumnDef<IStudentRankingHistoryByStudent> = {
      header: "Xem Bảng điểm",
      accessorKey: "viewDetails",
      Cell: ({ row }) => (
        <MyCenterFull>
          <EvaluationScoreboardSummaryButtonModal
            student={selectedStudent}
            historyByStudent={row.original}
          />
        </MyCenterFull>
      ),
    };

    return [...baseColumns, ...dynamicColumns, detailColumn];
  }, [uniqueStandardOrders]);

  // Transform data for printing to include dynamic standardPoint fields
  const printData = useMemo(() => {
    return (
      queryHistoryByStudent.data?.map(record => {
        const dynamicFields = uniqueStandardOrders.reduce((acc, order) => {
          const standardPoint = record.standardPoints?.find(point => point.standardOrder === order)?.standardPoint;
          return { ...acc, [`standardPoint_${order}`]: standardPoint ?? "" };
        }, {});
        return { ...record, ...dynamicFields };
      }) ?? []
    );
  }, [queryHistoryByStudent.data, uniqueStandardOrders]);

  // Configure printConfig with dynamic fields
  const printConfig = useMemo(
    () => ({
      fields: [
        { header: "Năm học học kỳ", fieldName: "activityPlanName" },
        { header: "Tổng điểm", fieldName: "studentRankingPoint" },
        { header: "Xếp loại", fieldName: "rateName" },
        ...uniqueStandardOrders.map(order => ({
          header: `Điều ${order}`,
          fieldName: `standardPoint_${order}`,
        })),
      ],
      title: `Đợt đánh giá của sinh viên: ${selectedStudent?.fullName ?? ""}`,
      showRowNumbers: true,
    }),
    [uniqueStandardOrders, selectedStudent?.fullName]
  );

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
              value={selectedActivityPlanId ? selectedActivityPlanId?.toString() : ""}
              onChange={(value) => setSelectedActivityPlanId(value ? Number(value) : undefined)}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
            <MySelect
              data={queryFaculty.data?.map((faculty) => ({
                value: faculty.id?.toString() ?? "",
                label: faculty.name?.toString() ?? "",
              }))}
              clearable={false}
              label="Khoa"
              placeholder="Chọn khoa"
              value={selectedFacultyId ? selectedFacultyId.toString() : ""}
              onChange={(value) => setSelectedFacultyId(value ? Number(value) : undefined)}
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
  const renderStudentList = () => {
    return (
      <MyDataTable
        isLoading={queryStudentList.isLoading}
        isError={queryStudentList.isError}
        columns={columnStudentList}
        data={queryStudentList.data || []}
        enableMultiRowSelection={false}
        enableRowSelection={true}
        positionToolbarAlertBanner={"none"}
        getRowId={(row) => (row.id ? row.id.toString() : "")}
        mantineTableBodyRowProps={({ row }) => ({
          onClick: row.getToggleSelectedHandler(),
          style: {
            cursor: "pointer",
            backgroundColor: row.getIsSelected()
              ? KEYVALUE_COLORS.mantineBackgroundBlueLight
              : KEYVALUE_COLORS.mantineBackgroundPrimary,
          },
        })}
        onRowSelectionChange={setStudentIdSelection}
        state={{ rowSelection: studentIdSelection }}
      />
    )
  }
  const renderHistoryByStudent = () => {
    if (!selectedStudent) return null;

    return (
      <MyFieldset title={`Đợt đánh giá của sinh viên: ${selectedStudent?.fullName ?? ""}`}>
        <MyDataTable
          isLoading={queryHistoryByStudent.isLoading}
          isError={queryHistoryByStudent.isError}
          renderTopToolbarCustomActions={(table) => (
            <>
              {permissionStore.state.currentPermissionPage?.isPrint &&
                <MyButtonPrintTablePDF printConfig={printConfig} data={printData}>In</MyButtonPrintTablePDF>
              }
            </>
          )}
          columns={columnHistoryByStudent}
          data={queryHistoryByStudent.data || []}
          initialState={{
            columnPinning: {
              right: ["viewDetails"],
            },
          }}
        />
      </MyFieldset>
    )
  }


  return (
    <MyFlexColumn>
      {renderFilterBar()}
      {renderStudentList()}
      {renderHistoryByStudent()}
    </MyFlexColumn>
  );
}