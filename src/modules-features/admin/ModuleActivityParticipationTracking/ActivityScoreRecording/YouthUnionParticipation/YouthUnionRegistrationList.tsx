"use client"
import { service_studentsActivityRegistration } from '@/api/services/service_studentsActivityRegistration';
import { MyActionIconModal } from '@/components/ActionIcons/ActionIconModal/MyActionIconModal';
import MyCenterFull from '@/components/CenterFull/MyCenterFull';
import { MyDataTable } from '@/components/DataDisplay/DataTable/MyDataTable';
import { IEvent } from '@/interfaces/event';
import { IStudentEvent } from '@/interfaces/StudentEvent';
import { Group, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconUserPlus } from '@tabler/icons-react';
import { useMyReactQuery } from 'aq-fe-framework/hooks';
import { MRT_ColumnDef } from 'mantine-react-table';
import { useMemo } from 'react';
import YouthUnionButtonDelete from './YouthUnionButtonDelete';

type IconType = "number" | "icon";

export default function YouthUnionRegistrationList({ eventValue, iconType = "number" }: { eventValue: IEvent, iconType?: IconType }) {
  const disc = useDisclosure();

  const studentEventQuery = useMyReactQuery({
    queryKey: ["YouthUnionRegistrationList_GetByEvent", eventValue.id],
    axiosFn: () => service_studentsActivityRegistration.getByEvent({
      eventId: eventValue.id
    }),
    options: { enabled: disc[0] },
  });


  const columns = useMemo<MRT_ColumnDef<IStudentEvent & { isTotalRow?: boolean }>[]>(() => [
    {
      header: "STT",
      Cell: ({ row }) => row.original.isTotalRow ? <Text fw={500} fz='sm' c='red'>Tổng:</Text> : row.index + 1,
      size: 60,
    },
    {
      header: "Họ và tên",
      accessorKey: "studentName",
      Cell: ({ row }) =>
        row.original.isTotalRow
          ? <Text fw={500} fz='sm' c='red'>{row.original.studentName}</Text>
          : row.original.studentName,
    },
    {
      header: "Điểm",
      accessorKey: "point",
      size: 80,
      Cell: ({ row }) =>
        row.original.isTotalRow
          ? <MyCenterFull > <Text fw={500} fz='sm' c='red'>{row.original.point}</Text></MyCenterFull>
          : row.original.point,
    },
  ], []);

  if (studentEventQuery.isLoading) return "Loading...";
  if (studentEventQuery.isError) return "Error loading data";

  const originalData = Array.isArray(studentEventQuery.data) ? studentEventQuery.data : [];
  const totalPoint = originalData.reduce((sum, curr) => sum + (Number(curr.point) || 0), 0);
  const totalRow = {
    studentName: `${originalData.length} Sinh viên tham gia`,
    point: totalPoint,
    isTotalRow: true,
  };
  const displayData: (IStudentEvent & { isTotalRow?: boolean })[] = [...originalData, totalRow];


  return (
    <Group>
      <MyActionIconModal
        modalSize={"70%"}
        variant="transparent"
        onSubmit={() => { }}
        title="Danh sách sinh viên đăng ký"
        icon={
          iconType === "number"
            ? <Text fz={"sm"} fw={400} span c={(eventValue?.registrationCount ?? 0) > 0 ? "blue" : "black"}>
              {eventValue.registrationCount ?? 0}
            </Text>
            : <IconUserPlus color="blue" />
        }
        disclosure={disc}
      >
        <MyDataTable
          enableRowNumbers={false}
          enableColumnFilterModes={true}
          enableColumnFilters={true}
          columns={columns}
          data={displayData}
          renderRowActions={({ row }) => {
            if (row.original.isTotalRow) return null;
            return (
              <MyCenterFull>
                <YouthUnionButtonDelete id={row.original.id!} name={row.original.studentName!} />
              </MyCenterFull>
            );
          }}
        />
      </MyActionIconModal>
    </Group>
  );
}
