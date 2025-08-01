import { service_studentsActivityParticipation } from "@/api/services/service_studentsActivityParticipation";
import { MyButtonModal } from "@/components/Buttons/ButtonModal/MyButtonModal";
import MyCenterFull from "@/components/CenterFull/MyCenterFull";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import { IStudentEvent } from "@/interfaces/StudentEvent";
import { Checkbox } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { MRT_ColumnDef } from "mantine-react-table";
import { useEffect, useMemo, useState } from "react";
import StudentsActivityParticipationButtonCreate from "./StudentsActivityParticipationButtonCreate";
import StudentsActivityParticipationButtonDelete from "./StudentsActivityParticipationButtonDelete";

interface StudentsActivityParticipationModalProps {
  eventId: number;
  value: number;
}

export default function StudentsActivityParticipationButtonModal({ eventId, value }: StudentsActivityParticipationModalProps) {
  const disclosure = useDisclosure(false);
  const [opened, setOpened] = useState(false);

  const studentDataQuery = useMyReactQuery({
    queryKey: ["F_8zyxe8t6gn_StudentsActivityParticipationModal_GetBy", eventId],
    axiosFn: () => service_studentsActivityParticipation.getBy(
      `?eventId=${eventId}`
    ),
    options: {
      enabled: opened
    }
  });

  useEffect(() => {
    setOpened(disclosure[0]);
  }, [disclosure[0]]);

  const refreshData = () => {
    if (opened) {
      studentDataQuery.refetch();
    }
  };

  const columns = useMemo<MRT_ColumnDef<IStudentEvent>[]>(
    () => [
      {
        accessorKey: "studentName",
        header: "Họ và tên",
        enableSorting: true,
      },
      {
        accessorKey: "point",
        header: "Điểm",
        enableSorting: true,
      },
      {
        accessorKey: "isRegistration",
        header: "Đăng ký",
        Cell: ({ row }) => (
          <MyCenterFull>
            <Checkbox checked={row.original.isRegistration} readOnly />
          </MyCenterFull>
        ),
        enableSorting: true,
      },
    ],
    []
  );

  return (
    <>
      <MyButtonModal
        disclosure={disclosure}
        title="Danh sách sinh viên tham gia"
        modalSize="xl"
        variant="transparent"
        crudType="default"
        label={value.toString()}
      >
        <StudentsActivityParticipationButtonCreate
          eventId={eventId}
          onSuccess={refreshData}
        />
        <MyDataTable
          columns={columns}
          data={studentDataQuery.data || []}
          enableRowNumbers
          enableColumnFilters
          enableGlobalFilter
          enablePagination
          rowActionSize={120}
          renderRowActions={({ row }) => (
            <MyCenterFull>
              <StudentsActivityParticipationButtonDelete id={row.original.id!} name={row.original.studentName!}/>
            </MyCenterFull>
          )}
        />
      </MyButtonModal>
    </>
  );
}
