import { ENUM_GENDER } from "@/constants/enum/global";
import { Box } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { MyDataTable } from "aq-fe-framework/components";
import { MyButton, MyButtonModal } from "aq-fe-framework/core";
import { MRT_ColumnDef } from "mantine-react-table";
import { useState } from "react";

interface StudentCreateProps {
    availableStudents: any[];
    onCreate: (students: any[]) => void;
}

export default function StudentCreate({ availableStudents, onCreate }: StudentCreateProps) {
    // store selected row IDs
    const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});
    const dis = useDisclosure()
    const columns: MRT_ColumnDef<any>[] = [
        { header: "Mã SV", accessorKey: "code", size: 150 },
        {
            header: "Họ và tên", size: 150,
            accessorKey: "fullName"
        },
        {
            header: "Giới tính",
            accessorFn: (row) => ENUM_GENDER[row.gender]
        },
        {
            header: "Mã lớp",
            accessorKey: "classCode"
        },
        { header: "Email", accessorKey: "email", size: 250 },
    ];

    return (
        <MyButtonModal
            disclosure={dis}
            buttonProps={{
                actionType: "create",
                title: "Thêm",
                type: 'button'
            }}
            modalProps={{
                title: "Thêm",
                size: '90%'
            }}
        >
            <Box>
                <MyDataTable
                    enableRowSelection // must be enabled
                    columns={columns}
                    data={availableStudents}
                    state={{ rowSelection }}
                    onRowSelectionChange={setRowSelection}
                    getRowId={(row) => row.id}
                    renderTopToolbarCustomActions={() =>
                        <MyButton
                            title="Thêm"
                            type="button" // avoid triggering parent submit
                            onClick={() => {  // <-- change from onSubmit to onClick
                                const selected = availableStudents.filter((s) => rowSelection[s.id]);
                                if (selected.length > 0) {
                                    onCreate(selected);
                                    setRowSelection({});
                                    dis[1].close(); // close the modal
                                }
                            }}
                        >
                            Thêm
                        </MyButton>
                    }
                />
            </Box>
        </MyButtonModal>
    );
}
