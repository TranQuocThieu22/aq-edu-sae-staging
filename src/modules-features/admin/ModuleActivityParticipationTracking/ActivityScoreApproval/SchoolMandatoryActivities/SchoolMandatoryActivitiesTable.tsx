import { Checkbox, Group, Text } from "@mantine/core";

import { MRT_ColumnDef } from "mantine-react-table";

import { service_event } from "@/api/services/service_event";
import AQButtonPrintTable from "@/components/Buttons/ButtonCRUD/AQButtonPrintTable";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import MyCheckbox from "@/components/Checkbox/MyCheckbox";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import MyHtmlWrapper from "@/components/Layouts/HtmlWrapper/MyHtmlWrapper";
import { IEvent } from "@/interfaces/event";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { useMemo, useState } from "react";
import ButtonApprove from "./ButtonApprove";
import EventProofModal from "./EventProofModal";
import StudentsActivityParticipationButtonModal from "./StudentsActivityParticipationButtonModal";
import StudentsActivityRegistrationButtonModal from "./StudentsActivityRegistrationButtonModal";

export default function SchoolMandatoryActivitiesTable() {
  const [isRequiredHidden, setIsRequiredHidden] = useState<boolean>(true);
  const permissionStore = useStore_Permission()
  const { data: eventGroups, isLoading, isError, refetch } = useMyReactQuery({
    queryKey: ["getEventOnPlan"],
    axiosFn: () => service_event.getEventOnPlan({
      standardId: 0,
      host: 0,
      facultyId: 0,
      isOrganization: false,
    })
  });

  const columns = useMemo<MRT_ColumnDef<IEvent>[]>(
    () => [
      {
        accessorKey: "standardCode",
        header: "Điều",
        enableSorting: true,
      },
      {
        accessorKey: "name",
        header: "Tên sự kiện",
        enableSorting: true,
        accessorFn(row) {
          return row.isRequired ? (
            <>
              <MyHtmlWrapper html={row.name!} />
              <Text c='red'>(*)</Text>
            </>
          ) : (
            <MyHtmlWrapper html={row.name!} />
          );
        }
      },
      {
        accessorKey: "hostName",
        header: "Đơn vị tổ chức",
        enableSorting: true,
      },
      {
        accessorKey: "reviewdName",
        header: "Đơn vị ghi nhận",
        enableSorting: true,
      },
      {
        accessorKey: "completedName",
        header: "Đơn vị công nhận",
        enableSorting: true,
      },
      {
        accessorKey: "maxPoint",
        header: "Điểm tối đa",
        enableSorting: true,
        Cell: ({ row }) => (
          <MyCenterFull>
            <Text>{row.original.maxPoint}</Text>
          </MyCenterFull>
        ),
      },
      // {
      //   accessorKey: "minusPoints",
      //   header: "Điểm trừ",
      //   enableSorting: true,
      //   Cell: ({ row }) => (
      //     <MyCenterFull>
      //       <Text>{row.original.minusPoints}</Text>
      //     </MyCenterFull>
      //   ),
      // },
      {
        accessorKey: "isCompleted",
        header: "Trạng thái",
        Cell: ({ row }) => (
          <MyCenterFull>
            <Checkbox checked={row.original.isCompleted} readOnly />
          </MyCenterFull>
        ),
        enableSorting: true,
      },
      {
        accessorKey: "registrationCount",
        header: "SLSV đã đăng ký",
        enableSorting: true,
        Cell: ({ row }) => {
          const value = row.original.registrationCount;
          return (
            <MyCenterFull>
              {value !== undefined && (
                <StudentsActivityRegistrationButtonModal eventId={row.original.id ?? 0} value={value} />
              )}
            </MyCenterFull>
          );
        },
      },
      {
        accessorKey: "participationCount",
        header: "SLSV đã tham gia",
        enableSorting: true,
        Cell: ({ row }) => {
          const value = row.original.participationCount;
          return (
            <MyCenterFull>
              {value !== undefined && (
                <StudentsActivityParticipationButtonModal eventId={row.original.id ?? 0} value={value} />
              )}
            </MyCenterFull>
          )
        },
      },
      {
        id: "viewProof",
        header: "Xem minh chứng nhận điểm",
        Cell: ({ row }) => (
          <MyCenterFull>
            {row.original.proofPath && (
              <EventProofModal filePath={row.original.proofPath} />
            )}
          </MyCenterFull>
        ),
        enableSorting: false,
      },
    ],
    []
  );

  const printConfig = {
    fields: [
      { fieldName: "standardCode", header: "Điều", },
      {
        fieldName: "name",
        header: "Tên sự kiện",
        // Tạo div tạm thời để bỏ html tag
        formatFunction: (value: string) => {
          const tempDiv = document.createElement('div');
          tempDiv.innerHTML = value || '';
          return tempDiv.textContent || tempDiv.innerText || '';
        }
      },
      { fieldName: "hostName", header: "Đơn vị tổ chức" },
      { fieldName: "completedName", header: "Đơn vị ghi nhận" },
      { fieldName: "reviewdName", header: "Đơn vị công nhận" },
      { fieldName: "maxPoint", header: "Điểm tối đa" },
      { fieldName: "isCompleted", header: "Trạng thái" },
      { fieldName: "registrationCount", header: "SLSV đã đăng ký" },
      { fieldName: "participationCount", header: "SLSV đã tham gia" }
    ],
    title: `Ngày in: ${new Date().toLocaleDateString()}`,
    showRowNumbers: false,
  }

  const filteredData = useMemo(() => {
    if (!isRequiredHidden) {
      return eventGroups || [];
    }

    return (eventGroups || []).filter(event => !event.isRequired);
  }, [eventGroups, isRequiredHidden]);

  if (isLoading) return <Text>Đang tải dữ liệu...</Text>;
  if (isError) return <Text>Lỗi tải dữ liệu</Text>;

  return (
    <MyFieldset title="Công nhận điểm tham gia - Hoạt động bắt buộc cấp Trường">
      <MyDataTable
        columns={columns}
        data={filteredData}
        enableRowNumbers
        enableColumnFilters
        enableGlobalFilter
        enablePagination
        rowActionSize={120}
        renderTopToolbarCustomActions={
          () => {
            return (
              <Group>
                {/* {permissionStore.state.currentPermissionPage?.isPrint &&
                  <AQButtonPrintTable
                    printConfig={printConfig}
                    data={filteredData}
                  />
                } */}
                <MyCheckbox
                  label="Ẩn hoạt động bắt buộc"
                  checked={isRequiredHidden}
                  onChange={(e) => setIsRequiredHidden(e.target.checked)}
                />
              </Group>
            );
          }
        }
        renderRowActions={({ row }) => (
          <MyCenterFull>
            {row.original.isCompleted ? (
              <Checkbox checked readOnly />
            ) : (
              <ButtonApprove
                eventId={row.original.id ?? 0}
                onApproveSuccess={refetch}
              />
            )}
          </MyCenterFull>
        )}
      />
    </MyFieldset>
  );
}
