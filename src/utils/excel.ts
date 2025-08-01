import saveAs from "file-saver";
import * as XLSX from "xlsx";


export function utils_excel_downloadExcelFromJson({ dataSheets }: { dataSheets: { name: string, data?: any[] }[] }) {
    if (!dataSheets || dataSheets.length === 0) return;

    const wb = XLSX.utils.book_new();

    // Loop through each sheet data and add to workbook
    dataSheets.forEach(sheet => {
        if (sheet.data && sheet.data.length > 0) {
            const ws = XLSX.utils.json_to_sheet(sheet.data);
            XLSX.utils.book_append_sheet(wb, ws, sheet.name);
        }
    });

    // Export file
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8" });
    saveAs(blob, "exportData.xlsx");
}