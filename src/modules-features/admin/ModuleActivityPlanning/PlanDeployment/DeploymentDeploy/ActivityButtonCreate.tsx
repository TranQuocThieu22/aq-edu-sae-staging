import { service_address } from "@/api/services/service_address";
import { service_department } from "@/api/services/service_department";
import { service_event } from "@/api/services/service_event";
import { service_eventGroup } from "@/api/services/service_eventGroup";
import { service_standard } from "@/api/services/service_standard";
import MySelect from "@/components/Combobox/Select/MySelect";
import MyNumberInput from "@/components/Inputs/NumberInput/MyNumberInput";
import MyTextEditor from "@/components/Inputs/TextEditor/MyTextEditor";
import MyTextInput from "@/components/Inputs/TextInput/MyTextInput";
import { IEvent } from "@/interfaces/event";
import { Grid, Space } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { MyButtonCreate } from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useEffect } from "react";

export default function ActivityButtonCreate() {

    const queryStandard_GetAll = useMyReactQuery({
        queryKey: ["F_2gfu2tuhh6_Create_Standard"],
        axiosFn: () => service_standard.getAll(),
    });
    const query_Department_GetWorkingUnit = useMyReactQuery({
        queryKey: ["getWorkingUnit"],
        axiosFn: () => service_department.getWorkingUnit()
    })
    const queryDepartment_DepartmentOnly = useMyReactQuery({
        queryKey: ["getDepartmentOnly"],
        axiosFn: () => service_department.getDepartmentOnly()
    })
    const queryAddress_GetAll = useMyReactQuery({
        queryKey: ["address"],
        axiosFn: () => service_address.getAll()
    })
    const query_EventGroup_GetAll = useMyReactQuery({
        queryKey: ["getEventGroup"],
        axiosFn: () => service_eventGroup.getAll()
    })

    function formatDateTime(date: Date): string {
        const pad = (num: number) => num.toString().padStart(2, "0");

        const year = date.getFullYear();
        const month = pad(date.getMonth() + 1);
        const day = pad(date.getDate());
        const hours = pad(date.getHours());
        const minutes = pad(date.getMinutes());
        const seconds = pad(date.getSeconds());

        return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
    }

    function parseDateTime(dateTimeStr: string): Date {
        return new Date(dateTimeStr);
    }

    const form = useForm<IEvent>({
        initialValues: {
            code: "",
            startDate: formatDateTime(new Date()),
            endDate: formatDateTime(new Date()),
            minPoint: 0,
            maxPoint: 1,
        },
        validate: {
            code: (value) => value ? null : 'Không được để trống',
            name: (value) => value ? null : 'Không được để trống',
            standardId: (value) => value || value != 0 ? null : 'Không được để trống',
            reviewdBy: (value) => value ? null : 'Không được để trống',
            completedBy: (value) => value ? null : 'Không được để trống',
            host: (value) => value ? null : 'Không được để trống',
            address: (value) => value ? null : 'Không được để trống',
            maxPoint: (value) => {
                if (!value) {
                    return "Không được để trống"
                } else if (value < 0) {
                    return "Điểm tối đa không được âm"
                }
            },
            minPoint: (value) => {
                if (!value) {
                    return "Không được để trống"
                } else if (value < 0) {
                    return "Điểm tối thiểu không được âm"
                } else if (form.values.maxPoint && value > form.values.maxPoint) {
                    return "Điểm tối thiểu không được lớn hơn điểm tối đa"
                }
            }
        }
    });

    useEffect(() => {
        if (query_EventGroup_GetAll.isSuccess && query_EventGroup_GetAll.data.length > 0) {
            form.setFieldValue("eventGroupId", query_EventGroup_GetAll.data[0]?.id ?? 0);
        }
    }, [query_EventGroup_GetAll.isSuccess, query_EventGroup_GetAll.data]);


    return (
        <MyButtonCreate form={form}
            onSubmit={async (values) => {
                const response = await service_event.create(values)
                if (response.data.isSuccess == 0) {
                    notifications.show({
                        color: 'red',
                        message: response.data.data.code,
                    })
                }
                return response;
            }} modalSize={"60%"} >
            <Grid gutter={{ xs: 'lg' }}>
                <Grid.Col span={{ base: 12, md: 6 }}>
                    <MySelect
                        style={{ flex: "1", marginTop: "8px" }}
                        label="Điều"
                        error={form.errors.standardId as string | undefined}
                        placeholder="Chọn điều"
                        data={queryStandard_GetAll.isSuccess
                            ? queryStandard_GetAll.data.map((reg: any) => ({
                                value: reg?.id.toString(),
                                label: `${reg?.code} - ${reg?.name}`
                            }))
                            : []
                        }
                        value={form.values.standardId?.toString()}
                        onChange={(value: any) => form.setFieldValue("standardId", parseInt(value?.toString()!))}
                    />
                    <MySelect
                        style={{ flex: "1", marginTop: "8px" }}
                        label="Hoạt động"
                        placeholder="Chọn phương pháp"
                        data={query_EventGroup_GetAll.isSuccess
                            ? query_EventGroup_GetAll.data.map((reg: any) => ({
                                value: reg?.id.toString(),
                                label: `${reg?.code} - ${reg?.name}`
                            }))
                            : []
                        }
                        defaultValue={form.values.eventGroupId?.toString()}
                        onChange={(value: any) => form.setFieldValue("eventGroupId", parseInt(value?.toString()!))} />
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 6 }}>
                    <MySelect
                        style={{ flex: "1", marginTop: "8px" }}
                        label="Nguồn ghi nhận điểm"
                        placeholder="Chọn phương pháp"
                        data={[
                            { value: "1", label: "Có tham gia hoạt động" },
                            { value: "2", label: "Kết quả học tập" },
                            { value: "3", label: "Xác minh file minh chứng" }]}
                        defaultValue="1"
                        onChange={(value: any) => form.setFieldValue("evaluationMethodId", parseInt(value?.toString()!))} />
                    <MyTextInput label="Mã hoạt động" style={{ marginTop: "8px" }} disabled value={query_EventGroup_GetAll.isSuccess ? query_EventGroup_GetAll.data.find(x => x.id == form.values.eventGroupId)?.code + "" + query_EventGroup_GetAll.data.find(x => x.id == form.values.eventGroupId)?.eventNumber.toString() : ""} />
                </Grid.Col>
            </Grid>
            <Grid >
                <Grid.Col style={{ paddingTop: "0px", paddingBottom: "0px" }}>
                    <MyTextEditor error={form.errors.name as string | undefined}
                        label="Hoạt động ngoại khoá"
                        onChange={(value: any) => form.setFieldValue("name", value)} />
                </Grid.Col>
            </Grid>
            <Grid gutter={{ xs: 'lg' }}>
                <Grid.Col span={{ base: 12, md: 4 }}>
                    <MySelect
                        style={{ flex: "1", marginTop: "8px" }}
                        label="Đơn vị tổ chức"
                        placeholder="Đơn vị tổ chức"
                        data={queryDepartment_DepartmentOnly.isSuccess
                            ? queryDepartment_DepartmentOnly.data.map((reg: any) => ({
                                value: reg?.id.toString(),
                                label: `Mã ${reg?.code} - ${reg?.name}`
                            }))
                            : []
                        }
                        error={form.errors.host as string | undefined}
                        onChange={(value: any) => form.setFieldValue("host", parseInt(value?.toString()!))} />
                    <MySelect
                        style={{ flex: "1", marginTop: "8px" }}
                        label="Địa điểm tổ chức"
                        placeholder="Chọn địa điểm tổ chức"
                        data={queryAddress_GetAll.isSuccess
                            ? queryAddress_GetAll.data.map((reg: any) => ({
                                value: reg?.id.toString(),
                                label: `${reg.isInsiteSchool ? "Trong trường" : "Ngoài trường"} - ${reg?.name}`
                            }))
                            : []
                        }
                        error={form.errors.address as string | undefined}
                        // defaultValue={form.values.evaluationMethodId?.toString()}
                        onChange={(value: any) => form.setFieldValue("address", parseInt(value?.toString()!))} />

                    <DateTimePicker
                        valueFormat="YYYY-MM-DD HH:mm"
                        label="Ngày bắt đầu"
                        placeholder="Chọn ngày giờ"
                        style={{ flex: "1", marginTop: "8px" }}
                        value={parseDateTime(form.getInputProps("startDate").value)}
                        onChange={(value) => {
                            if (value) {
                                form.setFieldValue("startDate", formatDateTime(new Date(value)));
                            }
                        }}
                    />
                    <MyNumberInput
                        min={0}
                        style={{ flex: "1", marginTop: "8px" }}
                        label="Điểm tối thiểu"
                        placeholder="Điểm tối thiểu"
                        defaultValue={0}
                        {...form.getInputProps("minPoint")}
                        onChange={(value: any) => form.setFieldValue("minPoint", value)} />
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 4 }}>
                    <MySelect
                        style={{ flex: "1", marginTop: "8px" }}
                        label="Đơn vị ghi nhận"
                        placeholder="Chọn đơn vị ghi nhận"
                        data={query_Department_GetWorkingUnit.isSuccess
                            ? query_Department_GetWorkingUnit.data.map((reg: any) => ({
                                value: reg?.id.toString(),
                                label: `Mã ${reg?.code} - ${reg?.name}`
                            }))
                            : []
                        }
                        error={form.errors.reviewdBy as string | undefined}
                        onChange={(value: any) => form.setFieldValue("reviewdBy", parseInt(value?.toString()!))} />
                    <MySelect
                        style={{ flex: "1", marginTop: "8px" }}
                        label="Đối tượng đăng ký"
                        placeholder="Chọn đối tượng đăng ký"
                        data={[
                            { value: "1", label: "Toàn trường" },
                            { value: "2", label: "Sinh viên năm thứ" },
                            { value: "3", label: "Khoa chuyên môn" },
                            { value: "5", label: "Lớp sinh viên" }]}
                        defaultValue={"1"}
                        onChange={(value: any) => form.setFieldValue("evaluationMethodId", parseInt(value?.toString()!))} />

                    <DateTimePicker
                        valueFormat="YYYY-MM-DD HH:mm"
                        label="Ngày kết thúc"
                        placeholder="Chọn ngày giờ"
                        style={{ flex: "1", marginTop: "8px" }}
                        value={parseDateTime(form.getInputProps("endDate").value)}
                        onChange={(value) => {
                            if (value) {
                                form.setFieldValue("endDate", formatDateTime(new Date(value)));
                            }
                        }}
                    />
                    <MyNumberInput
                        min={0}
                        style={{ flex: "1", marginTop: "8px" }}
                        label="Điểm tối đa"
                        placeholder="Điểm tối đa"
                        defaultValue={0}
                        {...form.getInputProps("maxPoint")}
                        onChange={(value: any) => form.setFieldValue("maxPoint", value)} />
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 4 }}>
                    <MySelect
                        style={{ flex: "1", marginTop: "8px" }}
                        label="Đơn vị công nhận"
                        placeholder="Chọn đơn vị công nhận"
                        data={query_Department_GetWorkingUnit.isSuccess
                            ? query_Department_GetWorkingUnit.data.map((reg: any) => ({
                                value: reg?.id.toString(),
                                label: `Mã ${reg?.code} - ${reg?.name}`
                            }))
                            : []
                        }
                        error={form.errors.completedBy as string | undefined}
                        onChange={(value: any) => form.setFieldValue("completedBy", parseInt(value?.toString()!))} />

                    <Space style={{ flex: "1" }} h="45px" />
                    <MySelect
                        style={{ flex: "1", marginTop: "8px" }}
                        label="Buổi"
                        placeholder="Chọn Buổi"
                        data={[
                            { value: "1", label: "Sáng" },
                            { value: "2", label: "Trưa" },
                            { value: "3", label: "Chiều" }]}
                        defaultValue={form.values.session?.toString()}
                        onChange={(value: any) => form.setFieldValue("session", parseInt(value?.toString()!))} />
                    <MyNumberInput
                        min={0}
                        style={{ flex: "1", marginTop: "8px" }}
                        label="SLSV dự kiến"
                        placeholder="SLSV dự kiến"
                        defaultValue={form.values.quantity}
                        onChange={(value: any) => form.setFieldValue("quantity", value)} />
                </Grid.Col>


            </Grid>
        </MyButtonCreate>
    )
}