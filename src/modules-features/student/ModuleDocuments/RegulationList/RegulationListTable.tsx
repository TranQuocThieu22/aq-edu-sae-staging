'use client'
import { service_document } from "@/api/services/service_document";
import MyCheckbox from "@/components/Checkbox/MyCheckbox";
import { KEYVALUE_DOCUMENT_TYPES } from "@/constants/key-value/documentTypes";
import { utils_date_DateToDDMMYYYString } from "@/utils/date";
import { Accordion, Text } from "@mantine/core";
import { MyActionIconDownloadPDF, MyButtonViewPDF, MyCenterFull, MyDataTable, MyFieldset, MyFlexColumn } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import {
  MRT_ColumnDef
} from "mantine-react-table";
import { useMemo } from "react";

export default function RegulationListTable() {
  const Q_Document = useMyReactQuery({
    queryKey: ["document.GetByType"],
    axiosFn: () => service_document.getByType(KEYVALUE_DOCUMENT_TYPES.Regulations)
  })

  const documentGroups = useMemo(() => {
    if (!Q_Document.data) return {};

    return Q_Document.data.reduce((groups, document) => {
      const key = document.documentAttributeId || 0;
      if (!groups[key]) {
        groups[key] = {
          name: document.documentAttributeName || 'Khác',
          documents: []
        };
      }
      groups[key].documents.push(document);
      return groups;
    }, {} as Record<number, { name: string, documents: IDocument[] }>);
  }, [Q_Document.data]);

  const documentAttributeIds = useMemo(() => {
    return Object.keys(documentGroups).map(Number);
  }, [documentGroups]);

  const accordionDefaultValue = useMemo(() => {
    if (!documentAttributeIds.length) return [];
    return documentAttributeIds.map(id => id.toString());
  }, [documentAttributeIds]);

  if (Q_Document.isLoading) return "Đang tải dữ liệu..."
  if (Q_Document.isError) return "Có lỗi xảy ra!"

  return (
    <MyFieldset title="Danh mục quy định">
      <MyFlexColumn>
        <Accordion
          defaultValue={accordionDefaultValue}
          multiple
        >
          {documentAttributeIds.map((attributeId) => (
            <DocumentSubTable
              key={attributeId}
              attributeName={documentGroups[attributeId].name}
              documents={documentGroups[attributeId].documents}
              attributeId={attributeId}
            />
          ))}
        </Accordion>
      </MyFlexColumn>
    </MyFieldset>
  )
}

function DocumentSubTable({ attributeName, documents, attributeId }: { attributeName: string, documents: IDocument[], attributeId: number }) {
  const columns = useMemo<MRT_ColumnDef<IDocument>[]>(() => [
    { accessorKey: "decisionCode", header: "Số quy định", enableSorting: true },
    {
      accessorKey: "promulgateDate",
      header: "Ngày ban hành",
      enableSorting: true,
      Cell: ({ row }) => (
        <Text>
          {row.original.promulgateDate
            ? utils_date_DateToDDMMYYYString(new Date(row.original.promulgateDate))
            : "N/A"}
        </Text>
      ),
    },
    { accessorKey: "name", header: "Tên tài liệu", enableSorting: true },
    {
      accessorKey: "isCycleCheck",
      header: "Rà soát định kỳ",
      enableSorting: true,
      Cell: ({ row }) => (
        <MyCenterFull>
          <MyCheckbox
            checked={row.original.isCycleCheck}
            readOnly
          />
        </MyCenterFull>
      ),
    },
  ], []);

  return (
    <Accordion.Item value={attributeId.toString()}>
      <Accordion.Control>{attributeName}</Accordion.Control>
      <Accordion.Panel>
        <MyDataTable
          enableRowSelection={false}
          data={documents || []}
          columns={columns}
          renderRowActions={({ row }) => {
            return (
              <MyCenterFull>
                <MyButtonViewPDF id={row.original.id} isActionIcon />
                <MyActionIconDownloadPDF pdfLink='' />
              </MyCenterFull>
            );
          }}
        />
      </Accordion.Panel>
    </Accordion.Item>
  )
}