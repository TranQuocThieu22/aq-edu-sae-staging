'use client'

import { Flex, Tabs } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import ActivityAttendanceTable from "./ActivityAttendanceTable";
import { IStandardViewModal } from "./Interfaces/IStandardViewModel";


export default function StudentActivityAttendanceLayout() {
    const standardSelect = useState<number | undefined>(undefined)
    const queryStandardSelect = useQuery<IStandardViewModal[]>({
        queryKey: ['Q_Standard_Select_Data'],
        queryFn: async () => {
            return mockData || []
        },
    })

    return (
        <Flex
            gap="md"
            justify="center"
            direction="column" >
            <Tabs
                defaultValue="all" >
                <Tabs.List>
                    <Tabs.Tab value="all" onClick={() => standardSelect[1](undefined)} >
                        Tất cả
                    </Tabs.Tab>
                    {queryStandardSelect && queryStandardSelect.data?.sort((a, b) => (a.id ?? 0) - (b.id ?? 0)).map((item, index) => (
                        <Tabs.Tab key={item.id} value={item.id?.toString() || ''}
                            onClick={() => { item.id !== undefined && standardSelect[1](item.id) }} >
                            {'Điều ' + (index + 1)}
                        </Tabs.Tab>
                    ))}
                </Tabs.List>
            </Tabs>
            <ActivityAttendanceTable />
        </Flex >
    );
}



const mockData: IStandardViewModal[] = [
    { id: 1, name: 'Điều 1' },
    { id: 2, name: 'Điều 2' },
    { id: 3, name: 'Điều 3' },
    { id: 4, name: 'Điều 4' },
    { id: 5, name: 'Điều 5' },
]