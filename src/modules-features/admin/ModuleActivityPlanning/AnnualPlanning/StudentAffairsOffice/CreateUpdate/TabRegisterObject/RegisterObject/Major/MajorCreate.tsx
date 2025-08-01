import { Box } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { MyDataTable } from "aq-fe-framework/components";
import { MyButton, MyButtonModal } from "aq-fe-framework/core";
import { MRT_ColumnDef } from "mantine-react-table";
import { useState } from "react";

interface FacultyCreateProps {
    availableMajors: any[];
    onCreate: (faculties: any[]) => void;
}

export default function MajorCreate({ availableMajors, onCreate }: FacultyCreateProps) {
    const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});
    const dis = useDisclosure();

    const columns: MRT_ColumnDef<any>[] = [
        { header: "Mã ngành", accessorKey: "code", size: 150 },
        { header: "Tên ngành", accessorKey: "name", size: 300 },
        { header: "Mã khoa", accessorFn: (row) => row.faculty ? row.faculty.code : "", size: 150 },
    ];


    return (
        <MyButtonModal
            disclosure={dis}
            buttonProps={{ actionType: "create", title: "Thêm", type: "button" }}
            modalProps={{ title: "Thêm khoa", size: "90%" }}
        >
            <Box>
                <MyDataTable
                    enableRowSelection
                    columns={columns}
                    data={availableMajors}
                    state={{ rowSelection }}
                    onRowSelectionChange={setRowSelection}
                    getRowId={(row) => row.id}
                    renderTopToolbarCustomActions={() =>
                        <MyButton
                            title="Thêm"
                            type="button"
                            onClick={() => {
                                const selected = availableMajors.filter((f) => rowSelection[f.id]);
                                if (selected.length > 0) {
                                    onCreate(selected);
                                    setRowSelection({});
                                    dis[1].close();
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
