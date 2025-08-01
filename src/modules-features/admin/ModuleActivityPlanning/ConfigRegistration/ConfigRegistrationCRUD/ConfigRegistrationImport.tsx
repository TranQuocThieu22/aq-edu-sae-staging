// FIXME: Chưa có

"use client";

import { IClassActivityPlan } from "@/interfaces/classActivityPlan";
import { useModalsStack } from "@mantine/core";
import { ModalImportId, MyButton, MyModalImport } from "aq-fe-framework/core";
import { IUtils_Excel_ColumnConfig, utils_excel_download, utils_excel_exportExcel } from "aq-fe-framework/utils";
import ExcelJS from 'exceljs';

const config: IUtils_Excel_ColumnConfig<IClassActivityPlan>[] = [
  {
    fieldKey: "classCode",
    fieldName: "Mã lớp",
    isRequired: true
  },
  {
    fieldKey: "className",
    fieldName: "Tên lớp",
    isRequired: true
  },
  {
    fieldKey: "majorsCode",
    fieldName: "Mã ngành",
    isRequired: true
  },
  {
    fieldKey: "academicYear",
    fieldName: "Năm học học kỳ",
    isRequired: true
  },
  {
    fieldKey: "startRegistration",
    fieldName: "Ngày bắt đầu đăng ký",
    isRequired: true
  },
  {
    fieldKey: "endRegistration",
    fieldName: "Ngày kết thúc đăng ký",
    isRequired: true
  }
]

export default function ConfigRegistrationImport({ data }: { data: IClassActivityPlan[] }) {
  const stack = useModalsStack<ModalImportId>([])
  const handleExportStructure = async () => {
    const workbook = new ExcelJS.Workbook();
    await utils_excel_exportExcel<IClassActivityPlan>({
      workbook: workbook,
      sheetName: "",
      data: data,
      config: config
    })
    utils_excel_download({ name: "", workbook })
  }
  return (
    <>
      <MyModalImport
        fieldDefinition={
          [
            { key: "classCode", label: "Mã lớp" },
            { key: "className", label: "Tên lớp" },
            { key: "majorsCode", label: "Mã ngành" },
            { key: "academicYear", label: "Năm học học kỳ" },
            { key: "startRegistration", label: "Ngày bắt đầu đăng ký" },
            { key: "endRegistration", label: "Ngày kết thúc đăng ký" },
          ]
        }
        stack={stack}
        onExportStructure={() => {
          handleExportStructure()
        }}
        onExecute={(values) => {
          //NOTE: Dữ liệu sau khi map data
          console.log(values)
        }}
      />
      <MyButton actionType="import" onClick={() => stack.open("FileImportConfig")} />
    </>
  );
}