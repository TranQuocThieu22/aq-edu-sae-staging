import { IBodyImportParticipate, service_event } from '@/api/services/service_event';
import { useModalsStack } from '@mantine/core';
import { ModalImportId, MyButton, MyModalImport } from 'aq-fe-framework/core';
import { useMyReactMutation } from 'aq-fe-framework/hooks';
import { IUtils_Excel_ColumnConfig, utils_excel_download, utils_excel_exportExcel } from 'aq-fe-framework/utils';
import ExcelJS from "exceljs";

const config: IUtils_Excel_ColumnConfig<IBodyImportParticipate>[] = [
    {
        fieldKey: "studentCode",
        fieldName: "Mã sinh viên",
        isRequired: true
    },
    {
        fieldKey: "point",
        fieldName: "Điểm",
        isRequired: true
    },
]

export default function StudentAffairsImport({ eventId }: { eventId: number }) {
    const importMutation = useMyReactMutation({
        axiosFn: (body: IBodyImportParticipate[]) => service_event.importParticipate({ eventId }, body),
        mutationType: "import" // Setting ở đây sẽ tự notification nếu import thành công
    })
    const stack = useModalsStack<ModalImportId>([])
    const handleExport = async () => {
        const workbook = new ExcelJS.Workbook();
        await utils_excel_exportExcel<IBodyImportParticipate>({
            workbook: workbook,
            sheetName: "Danh sách sinh viên - điểm",
            data: [],
            config: config
        })
        utils_excel_download({ name: "Ghi nhận điểm tham gia phòng công tác sinh viên", workbook })
    }

    return (
        <>
            <MyModalImport
                fieldDefinition={config.map(item => ({
                    key: item.fieldKey,
                    label: item.fieldName
                }))}
                onExportStructure={handleExport}
                stack={stack}
                onExecute={(finalValues: IBodyImportParticipate[]) => {
                    importMutation.mutate(finalValues, {
                        onSuccess: () => {
                            // Tắt modal sau khi import thành công
                            stack.closeAll()
                        },
                    })
                }}
            />
            <MyButton actionType='import' onClick={() => stack.open("FileImportConfig")} />
        </>
    )
}
