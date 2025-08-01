'use client'

import { service_event } from "@/api/services/service_event";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import MyCheckbox from "@/components/Checkbox/MyCheckbox";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFieldset from "@/components/Inputs/Fieldset/MyFieldset";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import useS_Shared_ActivityPlan from '@/shared/ActivityPlan/useS_Shared_ActivityPlan';
import { Flex, Group, Text, Tooltip } from "@mantine/core";
import { MyHtmlWrapper } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { MRT_ColumnDef } from "mantine-react-table";
import { useEffect, useMemo, useState } from "react";
import { IMandatoryActivitiesEventInfoViewModel } from './interfaces/IMandatoryActivitiesParticipationViewModel';
import MandatoryActivitiesButtonUpdate from "./MandatoryActivitiesButtonUpdate";
import MandatoryActivitiesGenerateQR from "./MandatoryActivitiesGenerateQR";
import MandatoryActivitiesImportParticipation from "./MandatoryActivitiesImportParticipation";
import MandatoryActivitiesRegistrationModal from "./MandatoryActivitiesRegistrationModal";
import MandatoryActivitiesUploadProofFile from "./MandatoryActivitiesUploadProofFile";
import MandatoryActivitiesViewProofFile from "./MandatoryActivitiesViewProofFile";

export default function MandatoryActivitiesTable() {
  const [eventOnPlanData, setEventOnPlanData] = useState<IMandatoryActivitiesEventInfoViewModel[]>([]);
  const [isRequiredHidden, setIsRequiredHidden] = useState<boolean>(true);
  const activityPlanStore = useS_Shared_ActivityPlan();
  const permissionStore = useStore_Permission()
  const eventQuery = useMyReactQuery({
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
  });

  useEffect(() => {
    if (eventQuery.data) {
      setEventOnPlanData(eventQuery.data.sort((a, b) => a.name!.localeCompare(b.name!)));
    }
  }, [eventQuery.data]);

  const columns = useMemo<MRT_ColumnDef<IMandatoryActivitiesEventInfoViewModel>[]>(() => [
    {
      header: "Điều", accessorKey: "standardCode", size: 50,
      accessorFn: (row) => (
        <MyCenterFull>
          <Text>
            {row.standardCode}
          </Text>
        </MyCenterFull>
      )
    },
    {
      header: "Tên sự kiện", accessorKey: "name", size: 220,
      accessorFn: (row) => {
        return <Flex>
          <MyHtmlWrapper html={row.name!} /><Text>{' '}<Tooltip label="Tooltip">
            <span
              title="Hoạt động cố định"
              hidden={!row.isRequired}
              style={{ color: "red" }}>(*)</span>
          </Tooltip>
          </Text>
        </Flex>
      }
    },
    { header: "Đơn vị tổ chức", accessorKey: "hostName" },
    { header: "Đơn vị ghi nhận", accessorKey: "reviewdName", size: 190 },
    { header: "Đơn vị công nhận", accessorKey: "completedName", size: 210 },
    {
      header: "Điểm tối đa", accessorKey: "maxPoint", size: 160,
      accessorFn: (row) => (
        <MyCenterFull>
          <Text style={{ fontSize: '17px' }}>{row.maxPoint}</Text>
        </MyCenterFull>
      )
    },
    {
      header: "Điểm trừ", accessorKey: "minPoint", size: 140,
      accessorFn: (row) => (
        <MyCenterFull>
          <Text style={{ fontSize: '17px' }}>
            {row.minPoint}
          </Text>
        </MyCenterFull>
      )
    },
    {
      header: "Trạng thái", accessorKey: "isCompleted",
      accessorFn: (row) => {
        return (
          <MyCenterFull>
            <MyCheckbox
              checked={row.isCompleted ?? false}
              readOnly
            />
          </MyCenterFull>
        )
      },
      size: 150
    },
    {
      header: "SLSV Đã đăng ký", accessorKey: "registrationCount", size: 150,
      accessorFn: (row) => {
        return (
          <MyCenterFull>
            <MandatoryActivitiesRegistrationModal eventValue={row} iconType="number" />
          </MyCenterFull>
        )
      },
    },
    {
      header: "SLSV tham gia", accessorKey: "participationCount", size: 150,
      accessorFn: (row) => {
        return (
          <MyCenterFull>
            <MandatoryActivitiesButtonUpdate eventValue={row} iconType="number" />
          </MyCenterFull>
        )
      },
    },
    {
      header: "Thêm SV ", size: 60,
      accessorFn: (row) => {
        return (
          <MyCenterFull>
            <MandatoryActivitiesButtonUpdate eventValue={row} />
          </MyCenterFull>
        )
      }
    },
    {
      header: "Import", size: 60,
      accessorFn: (row) => {
        return (
          <MyCenterFull>
            {permissionStore.state.currentPermissionPage?.isExport && <MandatoryActivitiesImportParticipation eventValue={row} />}
          </MyCenterFull>
        )
      }
    },
    {
      header: "File minh chứng", size: 60,
      accessorFn: (row) => {
        return (
          <MyCenterFull>
            {permissionStore.state.currentPermissionPage?.isCreate && <MandatoryActivitiesUploadProofFile eventValue={row} />}
          </MyCenterFull>
        )
      }
    },
    {
      header: "Xem minh chứng ghi nhận điểm", accessorKey: "proofPath",
      accessorFn: (row) => {
        if (!row.proofPath) return null;
        return (
          <MyCenterFull>
            <MandatoryActivitiesViewProofFile eventValue={row} />
          </MyCenterFull>
        )
      }
    },
    {
      header: "QR code", size: 60,
      accessorFn: (row) => {
        return (
          <MyCenterFull>
            <MandatoryActivitiesGenerateQR eventValue={row} />
          </MyCenterFull>
        )
      }
    },
    {
      header: "Người cập nhật",
      accessorKey: "modifiedFullName",
    },
    {
      header: "Ngày cập nhật",
      accessorKey: "modifiedBy",
      accessorFn(originalRow) {
        // return utils_date_DateToDDMMYYYString(new Date(originalRow.ngayCapNhat!));
      },
    }
  ], [])

  const printConfig = {
    fields: [
      { fieldName: "standardCode", header: "Điều", },
      { fieldName: "name", header: "Tên đơn vị", },
      { fieldName: "hostName", header: "Đơn vị tổ chức" },
      { fieldName: "completedName", header: "Đơn vị ghi nhận" },
      { fieldName: "reviewdName", header: "Đơn vị công nhận" },
      { fieldName: "maxPoint", header: "Điểm tối đa" },
      { fieldName: "isCompleted", header: "Trạng thái" },
    ],
    title: `Ghi nhận điểm tham gia`,
    showRowNumbers: false,
  }

  const filteredData = useMemo(() => {
    if (!isRequiredHidden) {
      return eventOnPlanData || [];
    }

    return (eventOnPlanData || []).filter((row) => {
      const isRowRequired = (row as IMandatoryActivitiesEventInfoViewModel).isRequired;
      return !isRowRequired;
    });
  }, [eventOnPlanData, isRequiredHidden]);

  if (eventQuery.isLoading) return "Loading...";
  if (eventQuery.isError) return "Không có dữ liệu...";

  return (
    <MyFlexColumn>
      <MyFieldset title="Ghi nhận điểm tham gia Hoạt động bắt buộc cấp Trường">
        <MyDataTable
          initialState={{
            showColumnFilters: false,
            pagination: { pageIndex: 0, pageSize: 30 },
            sorting: [{ id: "standardCode", desc: true },],
            columnVisibility: { modifiedFullName: false, modifiedBy: false },
            expanded: true
          }}
          enableRowSelection={true}
          enableRowNumbers={true}
          renderTopToolbarCustomActions={
            () => {
              return (
                <Group>
                  {/* {permissionStore.state.currentPermissionPage?.isPrint && <MyButtonPrintTablePDF
                    printConfig={printConfig}
                    data={eventQuery.data}
                  >In</MyButtonPrintTablePDF>} */}
                  <MyCheckbox
                    checked={isRequiredHidden}
                    label={'Ẩn hoạt động bắt buộc'}
                    onChange={(e) => setIsRequiredHidden(e.target.checked)} />
                </Group>
              );
            }
          }
          columns={columns}
          data={filteredData}
        >
        </MyDataTable>
      </MyFieldset>
    </MyFlexColumn>
  )
}
