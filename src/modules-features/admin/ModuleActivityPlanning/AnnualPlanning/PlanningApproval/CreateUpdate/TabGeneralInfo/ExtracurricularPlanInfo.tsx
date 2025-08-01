import { service_address } from "@/api/services/service_address";
import { service_department } from "@/api/services/service_department";
import { service_eventGroup } from "@/api/services/service_eventGroup";
import { service_faculty } from "@/api/services/service_faculty";
import { service_standard } from "@/api/services/service_standard";
import MySelect from "@/components/Combobox/Select/MySelect";
import { Group, SelectProps, Text } from "@mantine/core";
import { TimePicker } from "@mantine/dates";
import { IconCheck } from "@tabler/icons-react";
import { MyDateInput, MyNumberInput, MyTextInput } from "aq-fe-framework/components";
import { MyRichTextEditor } from "aq-fe-framework/core";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useEffect } from "react";

// Enum Nguồn đăng kí
export enum RegisterType {
    School = 1,
    Faculty = 2,
    Major = 3,
    Class = 4,
    Students = 5,
}

export const registerTypeLabels: Record<RegisterType, string> = {
    [RegisterType.School]: "Trường",
    [RegisterType.Faculty]: "Khoa",
    [RegisterType.Major]: "Ngành",
    [RegisterType.Class]: "Lớp",
    [RegisterType.Students]: "Sinh viên",
};

export const registerTypeOptions = Object.entries(registerTypeLabels).map(
    ([value, label]) => ({ value: value.toString(), label })
);

export enum Session {
    Morning = 1,
    Noon = 2,
    Afternoon = 3,
}

export const sessionLabels: Record<Session, string> = {
    [Session.Morning]: "Buổi sáng",
    [Session.Noon]: "Buổi trưa",
    [Session.Afternoon]: "Buổi chiều",
};

export const sessionOptions = Object.entries(sessionLabels).map(
    ([value, label]) => ({ value: value.toString(), label })
);

export enum SourceType {
    Participate = 1,
    StudyResult = 2,
    FileVerification = 3,
}

export const sourceTypeLabels: Record<SourceType, string> = {
    [SourceType.Participate]: "Điểm danh",
    [SourceType.StudyResult]: "Kết quả học tập",
    [SourceType.FileVerification]: "Xác duyệt minh chứng",
};

export const sourceTypeOptions = Object.entries(sourceTypeLabels).map(
    ([value, label]) => ({ value, label })
);

interface IExtracurricularPlanInfoProps {
    form: any;
    disclosure: any;
    isUpdate: boolean;
    futurePlanId?: number
}

export default function ExtracurricularPlanInfo({ form, disclosure, isUpdate }: IExtracurricularPlanInfoProps) {

    // Data queries for selections
    const standardQuery = useMyReactQuery({
        queryKey: ["ActivityButtonUpdate_Standard_GetAll"],
        axiosFn: () => service_standard.getAll(),
        options: {
            enabled: disclosure[0],
        }
    });

    const eventGroupQuery = useMyReactQuery({
        queryKey: ["eventGroup"],
        axiosFn: () => service_eventGroup.getAll(),
        options: {
            enabled: disclosure[0],
        }
    })

    const departmentQuery = useMyReactQuery({
        queryKey: ["department"],
        axiosFn: () => service_department.getAll(),
        options: {
            enabled: disclosure[0],
        }
    })

    const facultyQuery = useMyReactQuery({
        queryKey: ["faculty"],
        axiosFn: () => service_faculty.getAll(),
        options: {
            enabled: disclosure[0],
        }
    })

    const addressQuery = useMyReactQuery({
        queryKey: ["address"],
        axiosFn: () => service_address.getAll(),
        options: {
            enabled: disclosure[0],
        }
    })

    // Auto generate attributes for selects on create mode
    useEffect(() => {
        const activityGroup = form.values.activityGroup;
        if (activityGroup && !form.values.activityCode && !isUpdate) {
            const groupPrefix = activityGroup.substring(0, 3).toUpperCase();
            const timestamp = Date.now().toString().slice(-4);
            form.setFieldValue('activityCode', `${groupPrefix}${timestamp}`);
        }
    }, [form, form.values.activityGroup, isUpdate]);

    useEffect(() => {
        if (standardQuery.data && !isUpdate) {
            form.setFieldValue('standardId', standardQuery.data[0].id)
        }
    }, [standardQuery.data,]);

    useEffect(() => {
        if (eventGroupQuery.data && !isUpdate) {
            const value = eventGroupQuery.data[0].id

            form.setFieldValue("eventGroupId", value)
            const selectedEventGroup = eventGroupQuery.data?.find(
                (eventGroup) => eventGroup.id === Number(value)
            );

            form.setFieldValue("code", `${selectedEventGroup?.code}${selectedEventGroup?.eventNumber}`);
        }
    }, [eventGroupQuery.data,]);

    useEffect(() => {
        if (departmentQuery.data && !isUpdate) {
            form.setFieldValue('host', departmentQuery.data[0].id)
            form.setFieldValue('reviewedBy', departmentQuery.data[0].id)
            form.setFieldValue('completedBy', departmentQuery.data[0].id)
        }
    }, [departmentQuery.data,]);

    useEffect(() => {
        if (facultyQuery.data && !isUpdate) {
            form.setFieldValue('facultyId', facultyQuery.data[0].id)
        }
    }, [facultyQuery.data,]);

    useEffect(() => {
        if (addressQuery.data && !isUpdate) {
            form.setFieldValue('address', addressQuery.data[0].id)
        }
    }, [addressQuery.data,]);

    const selectOption: SelectProps['renderOption'] = ({ option, checked }) => (
        <Group style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {checked && <IconCheck style={{ marginInlineEnd: 'auto' }}
                {...{ stroke: 1.5, color: 'currentColor', opacity: 0.6, size: 18, }} />}
            <div style={{ maxWidth: '450px', wordWrap: 'break-word', overflow: 'hidden' }}>
                <Text fz="sm" opacity={0.7}>{option.label}</Text>
            </div>
        </Group>
    );

    return (
        <>
            <Group grow>

                <MySelect
                    withAsterisk
                    readOnly
                    label="Điều"
                    data={standardQuery.data?.map((standard) => ({
                        value: standard.id?.toString() ?? '',
                        label: 'Mã: ' + standard.code + ' - ' + standard.name,
                    })) || []}
                    value={form.values.standardId?.toString()}
                    error={form.errors.standardId}
                    onChange={(value) => form.setFieldValue("standardId", Number(value))}
                    renderOption={selectOption}
                    searchable
                />

                <MySelect
                    withAsterisk
                    readOnly
                    label="Nguồn ghi nhận"
                    data={sourceTypeOptions}
                    defaultValue={form.values.source?.toString() ?? sourceTypeOptions[0].value}
                    value={form.values.source?.toString()}
                    onChange={(value) => form.setFieldValue("source", Number(value))}
                    searchable
                />

                <MySelect
                    withAsterisk
                    readOnly
                    label="Đối tượng đăng ký"
                    data={registerTypeOptions}
                    defaultValue={form.values.registerType?.toString() ?? registerTypeOptions[0].value}
                    value={form.values.registerType?.toString()}
                    onChange={(value) => form.setFieldValue("registerType", Number(value))}
                    searchable
                />
            </Group>

            <Group grow>
                <MySelect
                    withAsterisk
                    readOnly
                    label="Nhóm hoạt động"

                    value={form.values.eventGroupId?.toString()}
                    data={eventGroupQuery.data?.map((eventGroup) => ({
                        value: eventGroup.id?.toString() ?? '',
                        label: 'Mã: ' + eventGroup.code + ' - ' + eventGroup.name,
                    })) || []}
                    onChange={(value) => {
                        form.setFieldValue("eventGroupId", Number(value))

                        const selectedEventGroup = eventGroupQuery.data?.find(
                            (eventGroup) => eventGroup.id === Number(value)
                        );

                        form.setFieldValue("code", `${selectedEventGroup?.code}${selectedEventGroup?.eventNumber}`);
                    }}
                    renderOption={selectOption}
                    searchable
                />

                <MyTextInput
                    label="Mã hoạt động"
                    withAsterisk
                    readOnly

                    placeholder="Tự động tạo dựa trên nhóm hoạt động"
                    value={form.values.code ?? ''}
                />

                <MyNumberInput
                    readOnly
                    label="Số lượng đăng ký tối đa"
                    min={1}
                    max={1000}
                    {...form.getInputProps("quantity")}
                />
            </Group>

            <MyRichTextEditor
                readOnly
                inputWrapperProps={{
                    label: 'Mô tả hoạt động ngoại khóa',
                    withAsterisk: true

                }}
                error={form.errors.name}
                {...form.getInputProps("name")}
            />

            <Group grow>
                <MySelect
                    label="Đơn vị tổ chức"
                    withAsterisk
                    readOnly
                    value={form.values.host?.toString()}
                    defaultValue={form.values.host?.toString()}
                    error={form.errors.host}
                    data={departmentQuery.data?.map((department: any) => ({
                        value: department.id?.toString() ?? '',
                        label: 'Mã: ' + department.code + ' - ' + department.name,
                    })) || []}
                    onChange={(value) => form.setFieldValue("host", Number(value))}
                    renderOption={selectOption}
                />

                <MySelect
                    label="Đơn vị ghi nhận"
                    withAsterisk
                    readOnly
                    value={form.values.reviewedBy?.toString()}
                    defaultValue={form.values.reviewedBy?.toString()}
                    error={form.errors.reviewedBy}
                    data={departmentQuery.data?.map((department: any) => ({
                        value: department.id?.toString() ?? '',
                        label: 'Mã: ' + department.code + ' - ' + department.name,
                    })) || []}
                    onChange={(value) => form.setFieldValue("reviewedBy", Number(value))}
                    renderOption={selectOption}
                />

                <MySelect
                    label="Đơn vị công nhận"
                    withAsterisk
                    readOnly
                    value={form.values.completedBy?.toString()}
                    defaultValue={form.values.completedBy?.toString()}
                    error={form.errors.completedBy}
                    data={departmentQuery.data?.map((department: any) => ({
                        value: department.id?.toString() ?? '',
                        label: 'Mã: ' + department.code + ' - ' + department.name,
                    })) || []}
                    onChange={(value) => form.setFieldValue("completedBy", Number(value))}
                    renderOption={selectOption}
                />
            </Group>

            <Group grow>
                <MyDateInput
                    readOnly
                    label="Ngày bắt đầu"
                    minDate={new Date()}
                    {...form.getInputProps("startDate")}
                />
                <MyDateInput
                    readOnly
                    label="Ngày kết thúc"
                    minDate={form.values.startDate || new Date()}
                    {...form.getInputProps("endDate")}
                />
                <MySelect
                    readOnly
                    label="Buổi"
                    data={sessionOptions}
                    value={form.values.session?.toString()}
                    onChange={(value) => form.setFieldValue("session", Number(value))}
                />
            </Group>

            <Group grow>
                <MyNumberInput
                    withAsterisk
                    readOnly
                    label="Điểm tối thiểu"
                    min={0}
                    max={100}
                    precision={1}
                    defaultValue={0}
                    {...form.getInputProps("minPoint")}
                />
                <MyNumberInput
                    withAsterisk
                    readOnly
                    label="Điểm tối đa"
                    min={form.values.minScore || 0}
                    max={100}
                    precision={1}
                    {...form.getInputProps("maxPoint")}
                />
                <TimePicker
                    label="Giờ bắt đầu"
                    format="24h"
                    defaultValue={(() => {
                        const startDate = form.values.startDate;
                        if (!startDate) return undefined;

                        // If it's already a Date object
                        if (startDate instanceof Date) {
                            return startDate.toTimeString().slice(0, 5);
                        }

                        // If it's a string (ISO format like "2024-01-01T14:30:00")
                        if (typeof startDate === 'string' && startDate.includes('T')) {
                            return startDate.split('T')[1]?.slice(0, 5);
                        }

                        // If it's a string date, try to convert to Date first
                        if (typeof startDate === 'string') {
                            const date = new Date(startDate);
                            return date.toTimeString().slice(0, 5);
                        }

                        return undefined;
                    })()}
                    onChange={(value) => {
                        if (value) {
                            const startDate = form.values.startDate;
                            let newDate;

                            if (startDate instanceof Date) {
                                newDate = new Date(startDate);
                            } else if (typeof startDate === 'string') {
                                newDate = new Date(startDate);
                            } else {
                                // If no existing date, use today
                                newDate = new Date();
                            }

                            const [hours, minutes] = value.split(':');
                            newDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
                            form.setFieldValue("startDate", newDate);
                        }
                    }}
                />
            </Group>
        </>
    );
}