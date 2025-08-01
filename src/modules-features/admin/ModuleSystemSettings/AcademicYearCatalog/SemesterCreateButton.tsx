import { service_activityPlan } from "@/api/services/service_activityPlan";
import { Checkbox, Group } from "@mantine/core";
import { DatesProvider, DateTimePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { useQueryClient } from "@tanstack/react-query";
import { MyButtonCreate, MyNumberInput, MyTextInput } from "aq-fe-framework/components";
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

export default function SemesterCreateButton() {
    const queryClient = useQueryClient();
    const form = useForm<ISemesterViewModel>({
        initialValues: {
            id: 0,
            code: '',
            name: '',
            startDate: '',
            endDate: '',
            isCurrent: false
        },
        validate: {
            code: (value) => value ? null : 'Không được để trống',
            name: (value) => value ? null : 'Không được để trống',
            startDate: (value) => value ? null : 'Không được để trống',
            endDate: (value) => value ? null : 'Không được để trống',
        }
    });
    const handleDateChange = (field: 'startDate' | 'endDate', date: Date | null) => {
        const formattedDate = formatDateToString(date);
        form.setFieldValue(field, formattedDate);
    };

    const parseDateString = (dateString: string): Date | null => {
        return dateString ? new Date(dateString) : null;
    };

    return (
        <DatesProvider settings={{ locale: "vi" }}>

            <Group>
                <MyButtonCreate
                    title="Cập nhật năm học học kỳ - Danh sách NHHK"
                    form={form}
                    onSubmit={(values) => {
                        service_activityPlan.setCurrent(values.id)
                        queryClient.invalidateQueries()
                    }}
                >
                    <MyNumberInput label="Mã NHHK" {...form.getInputProps("code")} />
                    <MyTextInput label="Năm học" {...form.getInputProps("name")} />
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
                        checked={form.values.isCurrent}
                        color="blue"
                        size="md"
                        label="Học kỳ hiện hành"
                        onChange={(event) => form.setFieldValue('isCurrent', event.currentTarget.checked)}
                        error={form.errors.isCurrent}
                    />
                </MyButtonCreate>
            </Group>
        </DatesProvider>
    );
}