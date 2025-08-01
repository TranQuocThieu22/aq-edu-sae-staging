import { service_studentsActivityRegistration } from "@/api/services/service_studentsActivityRegistration";
import { MyButtonModal } from "@/components/Buttons/ButtonModal/MyButtonModal";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import { IStudentEvent } from "@/interfaces/StudentEvent";
import { Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { MRT_ColumnDef } from "mantine-react-table";
import { useEffect, useMemo, useState } from "react";

interface StudentsActivityRegistrationModalProps {
  eventId: number;
  value: number;
}

export default function StudentsActivityRegistrationButtonModal({ eventId, value }: StudentsActivityRegistrationModalProps) {
  const disclosure = useDisclosure(false);
  const [opened, setOpened] = useState(false);

  const studentDataQuery = useMyReactQuery({
    queryKey: ["FF_8zyxe8t6gn_StudentsActivityRegistrationModal_GetByEvent", eventId],
    axiosFn: () => service_studentsActivityRegistration.getByEvent({
      eventId: eventId
    }),
    options: {
      enabled: opened
    }
  });

  useEffect(() => {
    setOpened(disclosure[0]);
  }, [disclosure[0]]);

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
        Cell: ({ cell }) => {
          const value = cell.getValue<number | null>();
          return <Text>{value !== null ? value : '0'}</Text>;
        },
      },
    ],
    []
  );

  return (
    <>
      <MyButtonModal
        disclosure={disclosure}
        title="Danh sách sinh viên đã đăng ký"
        modalSize="xl"
        variant="transparent"
        crudType="default"
        label={value.toString()}
      >
        <MyDataTable
          columns={columns}
          data={studentDataQuery.data || []}
          enableRowNumbers
          enableColumnFilters
          enableGlobalFilter
          enablePagination
          rowActionSize={120}
        />
      </MyButtonModal>
    </>
  );
}
