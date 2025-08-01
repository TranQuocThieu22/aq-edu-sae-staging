import { OnChangeFn } from "@tanstack/table-core";
import { MRT_RowSelectionState } from "mantine-react-table";

export const createRowSelectionHandler = <T extends { id?: number }>(
    data: T[] | undefined,
    setSelectedRows: (rows: T[]) => void,
    setRowSelection: (updater: (prev: MRT_RowSelectionState) => MRT_RowSelectionState) => void
): OnChangeFn<MRT_RowSelectionState> => {
    return (updaterOrValue) => {
        setRowSelection((prevSelection) => {
            const newSelection = typeof updaterOrValue === "function"
                ? updaterOrValue(prevSelection)
                : updaterOrValue;

            setSelectedRows(data?.filter(row => newSelection[row.id?.toString() ?? ""]) ?? []);
            return newSelection;
        });
    };
};