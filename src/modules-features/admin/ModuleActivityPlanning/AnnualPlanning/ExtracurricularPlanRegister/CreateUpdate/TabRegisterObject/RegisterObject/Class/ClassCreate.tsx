import { Box } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { MyDataTable } from "aq-fe-framework/components";
import { MyButton, MyButtonModal } from "aq-fe-framework/core";
import { MRT_ColumnDef } from "mantine-react-table";
import { useState } from "react";

interface FacultyCreateProps {
    availableClasses: any[];
    onCreate: (faculties: any[]) => void;
}

export default function ClassCreate({ availableClasses, onCreate }: FacultyCreateProps) {
    const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});
    const dis = useDisclosure();

    const columns: MRT_ColumnDef<any>[] = [
        { header: "Mã lớp", accessorKey: "code", size: 150 },
        { header: "Tên lớp", accessorKey: "name", size: 200 },
        { header: "Mã khoa", accessorFn: (row) => row.majors?.faculty ? row.majors?.faculty?.code : "", size: 150 },
        { header: "Mã ngành", accessorFn: (row) => row.majors ? row.majors.code : "", size: 150 },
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
                    data={availableClasses}
                    state={{ rowSelection }}
                    onRowSelectionChange={setRowSelection}
                    getRowId={(row) => row.id}
                    renderTopToolbarCustomActions={() =>
                        <MyButton
                            title="Thêm"
                            type="button"
                            onClick={() => {
                                const selected = availableClasses.filter((f) => rowSelection[f.id]);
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
