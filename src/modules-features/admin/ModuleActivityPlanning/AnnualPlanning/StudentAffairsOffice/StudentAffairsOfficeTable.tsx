'use client'

import { service_activityPlan } from "@/api/services/service_activityPlan";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import CheckDuplicatePlanButton from "@/components/Prototype/Button/CheckDuplicatePlanButton";
import { IActivityPlan } from "@/interfaces/activityPlan";
import { IEvent } from "@/interfaces/event";
import { utils_date_DateToDDMMYYYString } from '@/utils/date';
import { Flex, Group, Text, Tooltip } from "@mantine/core";
import { MyButton, MyCheckbox, MyHtmlWrapper } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";
import StudentAffairsOfficeActivityCreateUpdateModal from "./CreateUpdate/StudentAffairsOfficeActivityCreateUpdateModal";
import StudentAffairsOfficeActivityDeleteListButton from "./Delete/StudentAffairsOfficeActivityDeleteListButton";
import AQButtonCreateByImportFile from "@/components/Buttons/ButtonCRUD/AQButtonCreateByImportFile";
import { notifications } from "@mantine/notifications";
import { IconTableExport } from "@tabler/icons-react";
import { useForm } from "@mantine/form";
import StudentAffairsOfficeActivityDeleteButton from "./Delete/StudentAffairsOfficeActivityDeleteButton";

interface StudentAffairsOfficeTableProps {
  setFixedActivityPointRatio: (value: string) => void
  standardId?: number
}

export default function StudentAffairsOfficeTable({ standardId, setFixedActivityPointRatio }: StudentAffairsOfficeTableProps) {
  const [isRequiredHidden, setIsRequiredHidden] = useState<boolean>(true);

  const form_multiple = useForm<any>({
    initialValues: {
      importedData: [],
    },
  });

  const futurePlanQuery = useMyReactQuery({
    queryKey: ["futurePlan", standardId],
    axiosFn: () => service_activityPlan.getFuturePlan({
      standardId: standardId,
      host: undefined,
      facultyId: undefined,
      searchText: "",
      startDate: undefined,
      endDate: undefined,
      pageNumber: 1,
      pageSize: 0
    })
  });

  const columns = useMemo<MRT_ColumnDef<IActivityPlan>[]>(() => {
    return [
      {
        header: "Điều", accessorKey: "standardCode", size: 50,
        accessorFn(row) {
          if (row.events) {
            return <StudentAffairsOfficeActivityCreateUpdateModal futurePlanId={row.id!} />;
          }
          return (row as IEvent).standardCode;
        },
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
    ]
  }, [])

  const filteredData = useMemo(() => {
    if (!isRequiredHidden) {
      return futurePlanQuery.data || [];
    }

    let totalMinPoint = 0;
    let totalMaxPoint = 0;

    futurePlanQuery.data?.forEach((row) => {
      row.events?.forEach((event) => {
        totalMinPoint += event.minPoint || 0;
        totalMaxPoint += event.maxPoint || 0;
      })
    });

    setFixedActivityPointRatio("" + totalMinPoint + "/" + totalMaxPoint);

    return (futurePlanQuery.data || []).filter((row) => {
      // Only include rows where isRequired is false or undefined
      const isRowRequired = (row as IEvent).isRequired;
      return !isRowRequired;
    }).map((row) => ({
      ...row,
      // Optionally filter sub-rows (events) if they also have isRequired
      events: row.events?.filter((event) => !(event as IEvent).isRequired) || []
    }));
  }, [futurePlanQuery.data, isRequiredHidden]);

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
        enableRowSelection={true}
        enableRowNumbers={true}
        enableExpanding={true}
        enableExpandAll={true}
        renderTopToolbarCustomActions={({ table }) => {
          const selectedRows =
            table.getSelectedRowModel().flatRows.filter((row) => !row.original.events).map((item) => item.original) ||
            [];

          console.log("aidjawdjwidj", selectedRows);

          return (<Group>
            <AQButtonCreateByImportFile
              form={form_multiple}
              onSubmit={() => console.log(form_multiple.values)}
            />
            <MyButton
              leftSection={<IconTableExport />}
              color="teal"
              size="sm"
              radius="sm"
              onClick={() => {
                notifications.show({
                  title: "Thông báo",
                  message:
                    "Chức năng này đang được phát triển, vui lòng quay lại sau.",
                  color: "blue",
                  autoClose: 5000,
                });
              }}
            >
              Export
            </MyButton>
            <StudentAffairsOfficeActivityDeleteListButton values={selectedRows} />
            <MyCheckbox
              checked={isRequiredHidden}
              label={'Ẩn hoạt động bắt buộc'}
              onChange={(e) => setIsRequiredHidden(e.target.checked)} />
          </Group>)
        }}
        columns={columns}
        data={filteredData}
        renderRowActions={({ row }) => {
          if (!row.original.events) {
            return (
              <MyCenterFull>
                <StudentAffairsOfficeActivityCreateUpdateModal values={row.original!} futurePlanId={row.original.id!} />
                <StudentAffairsOfficeActivityDeleteButton code={row.original.code!} id={row.original.id!} />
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