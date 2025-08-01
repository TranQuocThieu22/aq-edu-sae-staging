import { Box, Text } from "@mantine/core";
import { MyDataTable } from "aq-fe-framework/components";
import { MRT_ColumnDef } from "mantine-react-table";
import { useMemo, useState } from "react";

import ClassCreate from "./RegisterObject/Class/ClassCreate";
import ClassDelete from "./RegisterObject/Class/ClassDelete";
import FacultyCreate from "./RegisterObject/Faculty/FacultyCreate";
import FacultyDelete from "./RegisterObject/Faculty/FacultyDelete";
import MajorCreate from "./RegisterObject/Major/MajorCreate";
import MajorDelete from "./RegisterObject/Major/MajorDelete";
import StudentCreate from "./RegisterObject/Student/StudentCreate";
import StudentDelete from "./RegisterObject/Student/StudentDelete";

// ----------------- Types -----------------
type RegisterTarget = "FACULTY" | "MAJOR" | "CLASS" | "STUDENT_LIST" | "ALL_STUDENTS";

interface IRegisterObjectProps {
    form: any;
    pendingChangesByTarget: Record<
        Exclude<RegisterTarget, "ALL_STUDENTS">,
        { toAdd: any[]; toDelete: any[] }
    >;
    setPendingChangesByTarget: React.Dispatch<
        React.SetStateAction<
            Record<Exclude<RegisterTarget, "ALL_STUDENTS">, { toAdd: any[]; toDelete: any[] }>
        >
    >;
}

// ----------------- Mock Data -----------------
const mockFaculties = [
    { id: "CNTT", code: "CNTT", name: "Khoa Công nghệ Thông tin" },
    { id: "KT", code: "KT", name: "Khoa Kinh tế" },
];

const mockMajors = [
    { id: "CNTT", code: "CNTT", name: "Công nghệ Thông tin", facultyCode: "CNTT" },
    { id: "KT", code: "KT", name: "Kinh tế", facultyCode: "KT" },
];

const mockClasses = [
    { id: "CNTT01", code: "CNTT01", name: "K20CNTT01", facultyCode: "CNTT", majorCode: "CNTT" },
    { id: "KT02", code: "KT02", name: "K21KT02", facultyCode: "KT", majorCode: "KT" },
];

const mockStudents = [
    {
        id: "SV001",
        code: "SV001",
        firstName: "Nguyễn Văn",
        lastName: "An",
        email: "an@student.edu.vn",
    },
    {
        id: "SV002",
        code: "SV002",
        firstName: "Trần Thị",
        lastName: "Bình",
        email: "binh@student.edu.vn",
    },
];

export default function RegisterObject({
    form,
    pendingChangesByTarget,
    setPendingChangesByTarget,
}: IRegisterObjectProps) {
    const registrationTarget = form.values.registrationTarget as RegisterTarget;

    // Track table data per registrationTarget
    const [dataByTarget, setDataByTarget] = useState<
        Record<Exclude<RegisterTarget, "ALL_STUDENTS">, any[]>
    >({
        FACULTY: [],
        MAJOR: [],
        CLASS: [],
        STUDENT_LIST: [],
    });

    // Column definitions
    const facultyColumns = useMemo<MRT_ColumnDef<any>[]>(() => [
        { header: "Mã khoa", accessorKey: "code", size: 150 },
        { header: "Tên khoa", accessorKey: "name", size: 300 },
    ], []);

    const majorColumns = useMemo<MRT_ColumnDef<any>[]>(() => [
        { header: "Mã ngành", accessorKey: "code", size: 150 },
        { header: "Tên ngành", accessorKey: "name", size: 300 },
        { header: "Mã khoa", accessorKey: "facultyCode", size: 150 },
    ], []);

    const classColumns = useMemo<MRT_ColumnDef<any>[]>(() => [
        { header: "Mã lớp", accessorKey: "code", size: 150 },
        { header: "Tên lớp", accessorKey: "name", size: 200 },
        { header: "Mã khoa", accessorKey: "facultyCode", size: 150 },
        { header: "Mã ngành", accessorKey: "majorCode", size: 150 },
    ], []);

    const studentColumns = useMemo<MRT_ColumnDef<any>[]>(() => [
        { header: "Mã SV", accessorKey: "code", size: 150 },
        { header: "Họ lót", accessorKey: "firstName", size: 150 },
        { header: "Tên", accessorKey: "lastName", size: 100 },
        { header: "Email", accessorKey: "email", size: 250 },
    ], []);

    // Special Case
    if (registrationTarget === "ALL_STUDENTS") {
        return (
            <Box p="md">
                <Text c="dimmed" ta="center">
                    Dữ liệu toàn trường đã được chọn
                </Text>
            </Box>
        );
    }

    // Current target key & data
    const targetKey = registrationTarget as Exclude<RegisterTarget, "ALL_STUDENTS">;
    const currentData = dataByTarget[targetKey] || [];

    const columns =
        targetKey === "FACULTY"
            ? facultyColumns
            : targetKey === "MAJOR"
                ? majorColumns
                : targetKey === "CLASS"
                    ? classColumns
                    : studentColumns;

    const availableData =
        targetKey === "FACULTY"
            ? mockFaculties
            : targetKey === "MAJOR"
                ? mockMajors
                : targetKey === "CLASS"
                    ? mockClasses
                    : mockStudents;

    return (
        <Box>
            <MyDataTable
                enableRowSelection={false}
                columns={columns}
                data={currentData}
                renderTopToolbarCustomActions={() => {
                    switch (targetKey) {
                        case "FACULTY":
                            return (
                                <FacultyCreate
                                    availableFaculties={availableData.filter(
                                        (f) => !currentData.some((d) => d.id === f.id)
                                    )}
                                    onCreate={(selected) => {
                                        setDataByTarget((prev) => ({
                                            ...prev,
                                            [targetKey]: [
                                                ...currentData,
                                                ...selected.map((item) => ({ ...item, isNew: true })), // mark as new
                                            ],
                                        }));

                                        setPendingChangesByTarget((prev) => ({
                                            ...prev,
                                            [targetKey]: {
                                                ...prev[targetKey],
                                                toAdd: [
                                                    ...prev[targetKey].toAdd,
                                                    ...selected, // only add if it's new
                                                ],
                                            },
                                        }));
                                    }}

                                />
                            );
                        case "MAJOR":
                            return (
                                <MajorCreate
                                    availableMajors={availableData.filter(
                                        (m) => !currentData.some((d) => d.id === m.id)
                                    )}
                                    onCreate={(selected) => {
                                        setDataByTarget((prev) => ({
                                            ...prev,
                                            [targetKey]: [
                                                ...currentData,
                                                ...selected.map((item) => ({ ...item, isNew: true })), // mark as new
                                            ],
                                        }));

                                        setPendingChangesByTarget((prev) => ({
                                            ...prev,
                                            [targetKey]: {
                                                ...prev[targetKey],
                                                toAdd: [
                                                    ...prev[targetKey].toAdd,
                                                    ...selected, // only add if it's new
                                                ],
                                            },
                                        }));
                                    }}

                                />
                            );
                        case "CLASS":
                            return (
                                <ClassCreate
                                    availableClasses={availableData.filter(
                                        (c) => !currentData.some((d) => d.id === c.id)
                                    )}
                                    onCreate={(selected) => {
                                        setDataByTarget((prev) => ({
                                            ...prev,
                                            [targetKey]: [
                                                ...currentData,
                                                ...selected.map((item) => ({ ...item, isNew: true })), // mark as new
                                            ],
                                        }));

                                        setPendingChangesByTarget((prev) => ({
                                            ...prev,
                                            [targetKey]: {
                                                ...prev[targetKey],
                                                toAdd: [
                                                    ...prev[targetKey].toAdd,
                                                    ...selected, // only add if it's new
                                                ],
                                            },
                                        }));
                                    }}
                                />
                            );
                        default:
                            return (
                                <StudentCreate
                                    availableStudents={availableData.filter(
                                        (s) => !currentData.some((d) => d.id === s.id)
                                    )}
                                    onCreate={(selected) => {
                                        setDataByTarget((prev) => ({
                                            ...prev,
                                            [targetKey]: [
                                                ...currentData,
                                                ...selected.map((item) => ({ ...item, isNew: true })), // mark as new
                                            ],
                                        }));

                                        setPendingChangesByTarget((prev) => ({
                                            ...prev,
                                            [targetKey]: {
                                                ...prev[targetKey],
                                                toAdd: [
                                                    ...prev[targetKey].toAdd,
                                                    ...selected, // only add if it's new
                                                ],
                                            },
                                        }));
                                    }}

                                />
                            );
                    }
                }}
                renderRowActions={({ row }) => {
                    switch (targetKey) {
                        case "FACULTY":
                            return (
                                <FacultyDelete
                                    facultyData={row.original}
                                    onDelete={(id) => {
                                        const item = currentData.find((x) => x.id === id);
                                        if (!item) return;

                                        setDataByTarget((prev) => ({
                                            ...prev,
                                            [targetKey]: currentData.filter((x) => x.id !== id),
                                        }));

                                        setPendingChangesByTarget((prev) => {
                                            const current = prev[targetKey];

                                            // If it's a newly created item, remove it from toAdd and don't add to toDelete
                                            if (item.isNew) {
                                                return {
                                                    ...prev,
                                                    [targetKey]: {
                                                        ...current,
                                                        toAdd: current.toAdd.filter((x) => x.id !== id),
                                                    },
                                                };
                                            }

                                            // If it's from API (not new), add to toDelete
                                            return {
                                                ...prev,
                                                [targetKey]: {
                                                    ...current,
                                                    toDelete: [...current.toDelete, item],
                                                },
                                            };
                                        });
                                    }}

                                />
                            );
                        case "MAJOR":
                            return (
                                <MajorDelete
                                    majorData={row.original}
                                    onDelete={(id) => {
                                        const item = currentData.find((x) => x.id === id);
                                        if (!item) return;

                                        setDataByTarget((prev) => ({
                                            ...prev,
                                            [targetKey]: currentData.filter((x) => x.id !== id),
                                        }));

                                        setPendingChangesByTarget((prev) => {
                                            const current = prev[targetKey];

                                            // If it's a newly created item, remove it from toAdd and don't add to toDelete
                                            if (item.isNew) {
                                                return {
                                                    ...prev,
                                                    [targetKey]: {
                                                        ...current,
                                                        toAdd: current.toAdd.filter((x) => x.id !== id),
                                                    },
                                                };
                                            }

                                            // If it's from API (not new), add to toDelete
                                            return {
                                                ...prev,
                                                [targetKey]: {
                                                    ...current,
                                                    toDelete: [...current.toDelete, item],
                                                },
                                            };
                                        });
                                    }}

                                />
                            );
                        case "CLASS":
                            return (
                                <ClassDelete
                                    classData={row.original}
                                    onDelete={(id) => {
                                        const item = currentData.find((x) => x.id === id);
                                        if (!item) return;

                                        setDataByTarget((prev) => ({
                                            ...prev,
                                            [targetKey]: currentData.filter((x) => x.id !== id),
                                        }));

                                        setPendingChangesByTarget((prev) => {
                                            const current = prev[targetKey];

                                            // If it's a newly created item, remove it from toAdd and don't add to toDelete
                                            if (item.isNew) {
                                                return {
                                                    ...prev,
                                                    [targetKey]: {
                                                        ...current,
                                                        toAdd: current.toAdd.filter((x) => x.id !== id),
                                                    },
                                                };
                                            }

                                            // If it's from API (not new), add to toDelete
                                            return {
                                                ...prev,
                                                [targetKey]: {
                                                    ...current,
                                                    toDelete: [...current.toDelete, item],
                                                },
                                            };
                                        });
                                    }}

                                />
                            );
                        default:
                            return (
                                <StudentDelete
                                    student={row.original}
                                    onDelete={(id) => {
                                        const item = currentData.find((x) => x.id === id);
                                        if (!item) return;

                                        setDataByTarget((prev) => ({
                                            ...prev,
                                            [targetKey]: currentData.filter((x) => x.id !== id),
                                        }));

                                        setPendingChangesByTarget((prev) => {
                                            const current = prev[targetKey];

                                            // If it's a newly created item, remove it from toAdd and don't add to toDelete
                                            if (item.isNew) {
                                                return {
                                                    ...prev,
                                                    [targetKey]: {
                                                        ...current,
                                                        toAdd: current.toAdd.filter((x) => x.id !== id),
                                                    },
                                                };
                                            }

                                            // If it's from API (not new), add to toDelete
                                            return {
                                                ...prev,
                                                [targetKey]: {
                                                    ...current,
                                                    toDelete: [...current.toDelete, item],
                                                },
                                            };
                                        });
                                    }}

                                />
                            );
                    }
                }}
            />
        </Box>
    );
}
