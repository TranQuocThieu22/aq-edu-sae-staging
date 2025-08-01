"use client"
import baseAxios from '@/api/config/baseAxios';
import { service_account } from '@/api/services/service_account';
import { service_studentsActivityParticipation } from '@/api/services/service_studentsActivityParticipation';
import { MyActionIconModal } from '@/components/ActionIcons/ActionIconModal/MyActionIconModal';
import { MyButton } from '@/components/Buttons/Button/MyButton';
import MyCenterFull from '@/components/CenterFull/MyCenterFull';
import MyCheckbox from '@/components/Checkbox/MyCheckbox';
import { MyDataTable } from '@/components/DataDisplay/DataTable/MyDataTable';
import { IEvent } from '@/interfaces/event';
import { IStudentEvent } from '@/interfaces/StudentEvent';
import { utils_notification_show } from '@/utils/notification';
import { FileButton, Flex, Group, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import { IconFileExport, IconFileImport, IconFileXFilled, IconX } from '@tabler/icons-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useMyReactQuery } from 'aq-fe-framework/hooks';
import { MRT_ColumnDef } from 'mantine-react-table';
import { useEffect, useMemo, useState } from 'react';
import * as XLSX from "xlsx";
import YouthUnionButtonDelete from './YouthUnionButtonDelete';


export default function YouthUnionImportParticipation({ eventValue }: { eventValue: IEvent }) {
    const [fileData, setFileData] = useState<any[]>([]);
    const [fileInput, setFileInput] = useState<File | null>(null);

    const disc = useDisclosure();
    const queryClient = useQueryClient();

    const studentEventQuery = useMyReactQuery({
        queryKey: ["YouthUnionImportParticipation_GetBy", eventValue.id],
        axiosFn: () => service_studentsActivityParticipation.getBy(
            `?eventid=${eventValue.id}`
        ),
        options: {
            enabled: disc[0],
        },
    })

    const studentQuery = useMyReactQuery({
        queryKey: ["students", eventValue.id],
        axiosFn: () => service_account.getStudentList({
            pageNumber: 1,
            pageSize: 100,
        }),
        options: {
            enabled: disc[0],
        }
    })

    const handleExport = () => {
        const worksheet = XLSX.utils.json_to_sheet([]);

        const headers: { [key: string]: string } = { "studentCode": "studentCode", "point": "point" };

        XLSX.utils.sheet_add_aoa(worksheet, [Object.values(headers)], { origin: "A1" });

        // Export worksheet as an Excel file
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Exported Data");

        // Trigger the download
        XLSX.writeFile(workbook, `File_Cau_Truc_SV.xlsx`);
    };

    const importFileMutate = useMutation(
        {
            mutationFn: async (fileData: any[]) => {
                const params = `?eventId=${eventValue.id}`;
                const response = await baseAxios.post(`Event/ImportParticipate${params}`, fileData);

                return response.data;
            },
            onSuccess: () => {
                queryClient.invalidateQueries();
                utils_notification_show({ crudType: "update", message: "Đã import data thành công." });
            },
        }
    );

    useEffect(() => {
        if (fileData.length > 0) {
            importFileMutate.mutate(fileData);
        }
    }, [fileData]);

    useEffect(() => {
        if (fileInput === null) return
        const reader = new FileReader();
        reader.onload = (event) => {
            const binaryStr = event.target?.result;

            if (binaryStr) {
                const workbook = XLSX.read(binaryStr, { type: 'binary' });
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];
                const data = XLSX.utils.sheet_to_json(sheet);

                const validData = data.filter((row: any) => row.studentCode && row.point);

                if (validData.length === 0) {
                    notifications.show({
                        title: 'Cập nhật khônng thành công',
                        message: 'File không có dữ liệu hợp lệ',
                        color: 'red'
                    })
                    setFileInput(null);
                    return;
                }
                setFileData(validData);
            }
        };
        reader.readAsArrayBuffer(fileInput);
    }, [fileInput])

    const columns = useMemo<MRT_ColumnDef<IStudentEvent>[]>(() => [
        { header: "Họ và tên", accessorKey: "studentName", },
        {
            header: "Điểm", accessorKey: "point", size: 80,
            accessorFn: (row) =>
                <MyCenterFull >
                    <Text fz="sm"> {row.point}</Text>
                </MyCenterFull>
        },
        {
            header: "Đăng ký", accessorKey: "isRegistration", size: 80,
            accessorFn: (row) =>
                <MyCenterFull >
                    <MyCheckbox
                        checked={row.isRegistration}
                        readOnly
                    />
                </MyCenterFull>
        }
    ], [])

    if (studentEventQuery.isLoading || studentQuery.isLoading) return "Loading...";

    return (
        <Group>
            <MyActionIconModal
                modalSize={"60%"}
                variant="transparent"
                title="Danh sách sinh viên tham gia"
                icon={<IconFileImport color="#0dcaf0" style={{ background: 'transparent' }} />}
                disclosure={disc}
            >
                <MyDataTable
                    initialState={{
                        pagination: {
                            pageIndex: 0,
                            pageSize: 10
                        }
                    }}
                    enableRowNumbers={true}
                    enableColumnFilterModes={true}
                    enableColumnFilters={true}

                    columns={columns}
                    data={studentEventQuery.data || []}

                    renderRowActions={({ row }) => {
                        return (
                            <MyCenterFull>
                                <YouthUnionButtonDelete id={row.original!.id!} name={row.original!.studentName!} />
                            </MyCenterFull>
                        )
                    }}
                />
                <Flex direction="row" justify="space-between" align="center" >
                    <Flex gap={8}>
                        <MyButton
                            variant="outline"
                            color="cyan"
                            leftSection={<IconFileExport size={24} />}
                            onClick={handleExport}
                        >
                            Tải file mẫu
                        </MyButton>
                        <FileButton
                            onChange={(fileInput) => {
                                setFileInput(fileInput);
                            }}
                            accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet">
                            {(props) =>
                                <MyButton
                                    variant="outline"
                                    color="blue"
                                    leftSection={<IconFileXFilled size={24} />}
                                    {...props}
                                >
                                    Thêm file
                                </MyButton>
                            }
                        </FileButton>
                    </Flex>
                    <MyButton
                        onClick={() => disc[1].close()}
                        leftSection={<IconX size={24} />}
                        variant="outline"
                        color="red">
                        Đóng
                    </MyButton>
                </Flex>

            </MyActionIconModal>
        </Group>
    )
}