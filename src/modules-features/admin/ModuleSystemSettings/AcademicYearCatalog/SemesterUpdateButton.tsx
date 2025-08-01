import { service_activityPlan } from "@/api/services/service_activityPlan";
import { IActivityPlan } from "@/interfaces/activityPlan";
import { Checkbox, Group } from "@mantine/core";
import { DatesProvider, DateTimePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { useQueryClient } from "@tanstack/react-query";
import { MyActionIconUpdate, MyNumberInput, MyTextInput } from "aq-fe-framework/components";
import { useEffect, useState } from "react";
import ISemesterViewModel from "./interfaces/ISemesterViewModel";


// Hàm định dạng Date thành chuỗi YYYY-MM-DD HH:mm:ss
const formatDateToString = (date: Date | null): string => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Tháng bắt đầu từ 0
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

export default function SemesterUpdateButton({ data }: { data: IActivityPlan }) {
    const queryClient = useQueryClient()
    const [checked, setChecked] = useState(data.isCurrent);

    const form = useForm<ISemesterViewModel>({
        initialValues: {
            id: 0,
            code: '',
            name: '',
            startDate: '',
            endDate: '',
            isCurrent: false
        },

    });
    const handleDateChange = (field: 'startDate' | 'endDate', date: Date | null) => {
        const formattedDate = formatDateToString(date);
        form.setFieldValue(field, formattedDate);
    };
    useEffect(() => {
        setChecked(data.isCurrent);
        form.setFieldValue('isCurrent', data.isCurrent || false);
    }, [data.isCurrent]);

    const parseDateString = (dateString: string): Date | null => {
        return dateString ? new Date(dateString) : null;
    };
    useEffect(() => {
        form.initialize({
            id: data.id || 0,
            code: data.code || '',
            name: data.name || '',
            startDate: data.startDate || '',
            endDate: data.endDate || '',
            isCurrent: data.isCurrent || false
        })
    }, [data])
    return (
        <DatesProvider settings={{ locale: 'vi' }}>

            <Group>
                <MyActionIconUpdate
                    key={data.id}
                    title="Cập nhật năm học học kỳ - Danh sách NHHK"
                    form={form}
                    onSubmit={(values) => {
                        const inputStartDate = new Date(values.startDate);
                        const inputEndDate = new Date(values.endDate);
                        const utcStartDate = new Date(inputStartDate.getTime() - (inputStartDate.getTimezoneOffset() * 60000));
                        const utcEndDate = new Date(inputEndDate.getTime() - (inputEndDate.getTimezoneOffset() * 60000));
                        const body = {
                            id: values.id,
                            academicYearId: 3,
                            code: values.code,
                            name: values.name,
                            startDate: utcStartDate.toISOString(),
                            endDate: utcEndDate.toISOString()
                        }

                        service_activityPlan.update(body)
                        if (values.isCurrent) {
                            service_activityPlan.setCurrent(values.id)
                        }
                        queryClient.invalidateQueries();
                        form.reset();
                    }}
                >
                    <MyNumberInput
                        readOnly
                        label="Mã NHHK" {...form.getInputProps("code")} />
                    <MyTextInput
                        readOnly
                        label="Năm học" {...form.getInputProps("name")} />
                    <DateTimePicker
                        label="Start Date"
                        placeholder="Pick start date and time"
                        value={parseDateString(form.values.startDate) || new Date()}
                        onChange={(date) => handleDateChange('startDate', new Date(date))}
                        error={form.errors.startDate}
                    />
                    <DateTimePicker
                        label="End Date"
                        placeholder="Pick end date and time"
                        value={parseDateString(form.values.endDate) || new Date()}
                        onChange={(date) => handleDateChange('endDate', new Date(date))}
                        error={form.errors.endDate}
                    />
                    <Checkbox
                        checked={checked}
                        color="blue"
                        size="md"
                        label="Học kỳ hiện hành"
                        onChange={(e) => {
                            const next = e.currentTarget.checked;
                            setChecked(next);                 // update UI
                            form.setFieldValue('isCurrent', next); // update form store
                        }}
                    />
                </MyActionIconUpdate>
            </Group>
        </DatesProvider>
    );
}