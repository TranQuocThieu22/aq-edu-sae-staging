'use client';
import baseAxios from "@/api/config/baseAxios";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
//hoạt động bắt buộc
export interface F_xawveu4zfc_Read {
    id: number;
    code: string;
    name: string;
    concurrencyStamp: string;
    isEnabled: boolean;
    minPoint: number;
    maxPoint: number;
    note?: string;
    orderBy?: number | null;
    events?: any[];
    host: number;
    hostName: string;
    startDate: string; // Hoặc Date nếu bạn muốn parse nó thành Date object
    endDate: string;
    standardId: number;
    isNoted?: boolean | null;
    address: number;
    addressName?: string | null;
    quantity: number;
    facultyId: number;
    isRequired: boolean;
    isCompleted: boolean;
    registrationCount: number;
    participationCount: number;
    standardName: string;
    standardCode: string;
    facultyName: string;
    completedBy: number;
    completedName: string;
    reviewdName: string;
    reviewdBy: number;
    session: number;
    isTemplate: boolean;
    eventGroupId: number;
    eventGroupName: string;
    proofPath: string;
    standard?: any | null; // Nếu `standard` có kiểu dữ liệu cụ thể, bạn nên thay `any` bằng interface phù hợp
}
export default function useQ_xawveu4zfc_Read() {
    const [fileData, setFileData] = useState<any[]>([]);

    const allQuery = useQuery<F_xawveu4zfc_Read[]>({
        queryKey: ['F_xawveu4zfc_Read'],
        queryFn: async () => {
            const result = await baseAxios.get("/api/Event/eventRequired?standardId=0&pageNumber=1&pageSize=0");
            return result.data.data || [];
        },
    })

    return allQuery
}