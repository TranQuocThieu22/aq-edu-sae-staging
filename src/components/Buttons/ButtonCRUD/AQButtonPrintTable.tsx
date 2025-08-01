import { Button } from "@mantine/core";
import { IconPrinter } from "@tabler/icons-react";
import { MRT_RowData } from "mantine-react-table";

interface FieldConfig {
  fieldName: string; // Field name in the data
  header: string; // Header name for the print
  formatFunction?: (value: any, row: any) => any; // Optional formatting function
}

interface PrintConfig {
  fields: FieldConfig[]; // Array of field configurations
  title?: string; // Optional title for the printed table
  showRowNumbers?: boolean; // Optional flag to show row numbers
}

interface AQButtonPrintTableProps<TData extends MRT_RowData = any> {
  printConfig?: PrintConfig; // Optional print configuration
  objectName?: string; // Name of the file to print
  data?: TData[]; // Data to print
}

export default function AQButtonPrintTable<TData extends MRT_RowData = any>({
  printConfig,
  objectName,
  data,
}: AQButtonPrintTableProps<TData>) {
  // Hàm format ngày tháng theo định dạng dd/MM/yyyy
  const formatDate = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  // Hàm format giá trị theo kiểu dữ liệu
  const formatValue = (value: any): string => {
    if (value === undefined || value === null) {
      return '';
    }
    
    // Xử lý định dạng ngày tháng
    if (value instanceof Date) {
      return formatDate(value);
    }
    
    // Xử lý định dạng boolean
    if (typeof value === 'boolean') {
      return value ? '☑' : '☐';
    }
    
    // Xử lý các kiểu dữ liệu khác
    return String(value);
  };

  const printElement = () => {
    if (!data || data.length === 0) {
      console.error('No data provided for printing');
      return;
    }

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Vui lòng cho phép cửa sổ popup để in');
      return;
    }

    // Sao chép tất cả các thẻ <link> từ trang chính
    const links = Array.from(document.head.querySelectorAll('link[rel="stylesheet"]'))
      .map(link => `<link rel="stylesheet" href="${(link as HTMLLinkElement).href}">`)
      .join("\n");

    // Lấy toàn bộ nội dung <style> của trang chính
    const styles = Array.from(document.head.querySelectorAll('style'))
      .map(style => style.innerHTML)
      .join("\n");

    // Tạo bảng mới
    const newTable = document.createElement('table');
    
    // Thêm header row
    const headerRow = document.createElement('tr');
    
    // Thêm cột STT nếu được yêu cầu
    if (printConfig?.showRowNumbers) {
      const sttHeader = document.createElement('th');
      sttHeader.textContent = 'STT';
      sttHeader.style.width = '50px';
      headerRow.appendChild(sttHeader);
    }
    
    // Nếu có printConfig, sử dụng các trường từ printConfig
    if (printConfig && printConfig.fields && printConfig.fields.length > 0) {
      printConfig.fields.forEach(field => {
        const th = document.createElement('th');
        th.textContent = field.header;
        headerRow.appendChild(th);
      });
    } 
    // Nếu không có printConfig, sử dụng tất cả các trường từ dữ liệu
    else {
      const firstItem = data[0] as Record<string, any>;
      Object.keys(firstItem).forEach(key => {
        const th = document.createElement('th');
        th.textContent = key;
        headerRow.appendChild(th);
      });
    }
    
    newTable.appendChild(headerRow);
    
    // Thêm data rows
    data.forEach((item, index) => {
      const newRow = document.createElement('tr');
      
      // Thêm cột STT nếu được yêu cầu
      if (printConfig?.showRowNumbers) {
        const sttCell = document.createElement('td');
        sttCell.textContent = String(index + 1);
        newRow.appendChild(sttCell);
      }
      
      // Nếu có printConfig, sử dụng các trường từ printConfig
      if (printConfig && printConfig.fields && printConfig.fields.length > 0) {
        printConfig.fields.forEach(field => {
          const cell = document.createElement('td');
          
          // Lấy giá trị từ dữ liệu
          let value = (item as any)[field.fieldName];
          
          // Áp dụng hàm format nếu có
          if (field.formatFunction) {
            value = field.formatFunction(value, item);
          } else {
            // Sử dụng hàm format mặc định
            value = formatValue(value);
          }
          
          cell.textContent = value;
          newRow.appendChild(cell);
        });
      } 
      // Nếu không có printConfig, sử dụng tất cả các trường từ dữ liệu
      else {
        Object.values(item as Record<string, any>).forEach(value => {
          const cell = document.createElement('td');
          cell.textContent = formatValue(value);
          newRow.appendChild(cell);
        });
      }
      
      newTable.appendChild(newRow);
    });

    // Lấy ngày hiện tại để hiển thị
    const today = new Date();
    const formattedDate = today.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    // Xác định tiêu đề bảng
    const tableTitle = printConfig?.title || "Bảng dữ liệu";

    printWindow.document.write(`
            <!DOCTYPE html>
            <html>
                <head>
                    <title>${objectName || 'In'}</title>
                    ${links}  <!-- Chèn các file CSS -->
                    <style>
                        ${styles}  /* Chèn CSS nội bộ */
                        
                        body { 
                            margin: 0; 
                            padding: 20px; 
                            font-family: Arial, sans-serif;
                        }
                        @media print {
                            button { display: none; } /* Ẩn nút in */
                        }
                        table {
                            width: 100%;
                            border-collapse: collapse;
                            margin-top: 10px;
                        }

                        th, td {
                            border: 1px solid #ddd;
                            padding: 8px;
                            text-align: center; /* Mặc định căn giữa */
                        }

                        th:first-child, td:first-child {
                            text-align: center; /* Cột STT căn giữa */
                            padding-left: 12px;
                        }

                        th {
                            background-color: #f4f4f4;
                            font-weight: bold;
                        }

                        .printable h2 {
                            text-align: center;
                            font-size: 24px;
                            font-weight: bold;
                            margin-bottom: 20px;
                        }

                        .print-date {
                            text-align: right;
                            margin-top: 10px;
                            font-style: italic;
                            color: #666;
                        }

                        @media print {
                            body {
                                font-size: 14px;
                            }

                            table {
                                border: none;
                            }

                            button {
                                display: none;
                            }
                        }
                    </style>
                </head>
                <body>
                    <div class="printable">
                        <h2>${tableTitle}</h2>
                        <div class="print-date">Ngày in: ${formattedDate}</div>
                        ${newTable.outerHTML}
                    </div>
                    <script>
                        window.onload = function() {
                            window.print();
                            setTimeout(() => window.close(), 500);
                        }
                    </script>
                </body>
            </html>
        `);

    printWindow.document.close();
  };

  return (
    <Button
      variant="filled"
      color="blue"
      onClick={(event) => {
        event.preventDefault();
        printElement();
      }}
      leftSection={<IconPrinter />}
    >
      In
    </Button>
  );
}
