'use client'

import { service_studentsActivityParticipation } from "@/api/services/service_studentsActivityParticipation";
import { MyDataTable } from "@/components/DataDisplay/DataTable/MyDataTable";
import MyFlexColumn from "@/components/Layouts/FlexColumn/MyFlexColumn";
import { IStudentEvent } from "@/interfaces/StudentEvent";
import { useDisclosure } from "@mantine/hooks";
import { MyButtonModal, MyFieldset } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";
import { utils_date_dateToDDMMYYYString } from "aq-fe-framework/utils";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo } from "react";

export default function ListStudentOfActivityButtonModal({ classId, eventId }: { classId?: number, eventId: number }) {
    const disc = useDisclosure();
    const permissionStore = useStore_Permission()

    const Q_Student = useMyReactQuery({
        queryKey: ["ListStudentOfActivityButtonModal_getStudent", classId, eventId],
        axiosFn: async () => {
            const res = await service_studentsActivityParticipation.getBySubLeturer({
                eventId: eventId,
                classId: classId ?? undefined
            })
            return res
        },
        options: {
            enabled: !!eventId && disc[0]
        }
    })

    const columns = useMemo<MRT_ColumnDef<IStudentEvent>[]>(() => [
        { header: "Mã sinh viên", accessorKey: "studentCode" },
        { header: "Họ tên", accessorKey: "studentName" },
        {
            header: "Ngày sinh", accessorKey: "dateOfBirth", accessorFn: (row) => {
                return utils_date_dateToDDMMYYYString(new Date(row.dateOfBirth!))
            }
        },
        {
            header: "Giới tính", accessorKey: "gender", accessorFn: (row) => {
                if (!row?.gender) return ''
                return row?.gender === 1 ? 'Nam' : 'Nữ'
            }
        },
        { header: "Khoa", accessorKey: "facultyName" },
        { header: "Lớp", accessorKey: "className" },
    ], [])
    

    if (Q_Student.isLoading) return "Loading...";
    if (Q_Student.isError) return "Không có dữ liệu...";

    return (
        <MyButtonModal
            label="Xem"
            modalSize={"90%"}
            disclosure={disc}
            hidden={!permissionStore.state.currentPermissionPage?.isRead}
        >
            <MyFlexColumn>
                <MyFieldset title="Danh sách sinh viên" >
                    <MyDataTable
                        enableRowSelection={true}
                        enableRowNumbers={true}
                        columns={columns}
                        data={Q_Student?.data || []}
                    >
                    </MyDataTable>
                </MyFieldset>
            </MyFlexColumn>
        </MyButtonModal>
    )
}
