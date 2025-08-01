import { I_BasicAppShell_LinkItem } from "aq-fe-framework/components";

export const studentMenuData: I_BasicAppShell_LinkItem[] = [
    {
        label: "Văn bản quy định",
        links: [
            { label: "Danh mục quy định", link: "regulation-list" },
            { label: "Danh mục quy trình", link: "procedure-list" },
            { label: "Danh mục biểu mẫu", link: "form-template-list" }
        ]
    },
    {
        label: "Lập kế hoạch",
        link: "activity-planning",

    },
    {
        label: "Kế hoạch triển khai",
        link: "execution-plan",

    },
    {
        label: "Kết quả thực hiện",
        link: "execution-results",

    },
    {
        label: "Bảng điểm",
        links: [
            { label: "Bảng điểm hiện tại", link: "current-score-board" },
            { label: "Bảng điểm tổng hợp", link: "summary-score-board" }
        ]
    },
    {
        label: "Khiếu nại",
        link: "complaint",

    }
];