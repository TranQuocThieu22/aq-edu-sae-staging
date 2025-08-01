import { service_eventComplaint } from "@/api/services/service_eventComplaint";
import MySelect from "@/components/Combobox/Select/MySelect";
import MyNumberInput from "@/components/Inputs/NumberInput/MyNumberInput";
import MyTextArea from "@/components/Inputs/TextArea/MyTextArea";
import MyHtmlWrapper from "@/components/Layouts/HtmlWrapper/MyHtmlWrapper";
import { ENUM_EVENT_COMPLAINT_STATUS } from "@/constants/enum/global";
import { IEventComplaint } from "@/interfaces/eventComplaint";
import { Divider, Grid, Text } from "@mantine/core";
import { useForm } from "@mantine/form";
import { MyActionIconUpdate } from "aq-fe-framework/components";
import { useEffect } from "react";
import EventProofModal from "./EventProofModal";

export default function HandleComplaintButtonUpdate({ values }: { values: IEventComplaint }) {

    const form = useForm<IEventComplaint>({
        initialValues: values,
        validate:{
            
        }
    });

    useEffect(() => {
        form.setValues(values);
    }, [values]);

    return (
        <MyActionIconUpdate
            form={form}
            onSubmit={async () => {
                return await service_eventComplaint.complaintProcess(form.values);
            }}

            modalSize={"70%"}
            title={"Xử lý khiếu nại"}
        ><Divider my="xs" />
            <Grid >
                <Grid.Col span={{ base: 12, md: 3 }}>
                    <Text fw={600}>Sinh viên </Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 9 }}>
                    <Text>{form.values ? `${form.values?.studentCode} - ${form.values?.studentName}` : "Không xác định"}</Text>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 3 }}>
                    <Text fw={600}>Khoa</Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 9 }}>
                    <Text>{form.values ? `${form.values.facultyName}` : "Không xác định"}</Text>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 3 }}>
                    <Text fw={600}>Điều</Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 9 }}>
                    <Text fw={600}>{form.values.standardCode} </Text>
                    <Text>{form.values.standardName}</Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 3 }}>
                    <Text fw={600}>Hoạt động</Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 9 }}>
                    <Text fw={600}>{form.values?.eventCode}</Text>
                    <MyHtmlWrapper html={form.values?.eventName || ""} />
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 3 }}>
                    <Text fw={600}>Điểm</Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 9 }}>
                    <Text>{form.values?.point}</Text>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 3 }}>
                    <Text fw={600}>Điểm cần khiếu nại</Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 9 }}>
                    <Text>{form.values?.complaintPoint}</Text>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 3 }}>
                    <Text fw={600}>Nội dung khiếu nại</Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 9 }}>
                    <Text>{form.values?.description}</Text>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 3 }}>
                    <Text fw={600}>File minh chứng</Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 9 }}>
                    <Text>
                        {form.values?.path == null || form.values.path == "" ? "" : <EventProofModal filePath={form.values.path} />}
                    </Text>
                </Grid.Col>
            </Grid>
            <Divider my="xs" />

            <Grid>
                <Grid.Col span={{ base: 12, md: 2 }} style={{ display: "flex", alignItems: "center" }}>
                    <Text fw={600}>Điểm mới</Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 4 }}>
                    <MyNumberInput
                        min={0}
                        max={1000}
                        allowNegative={false}
                        style={{ flex: "1" }}
                        value={form.values.newPoint}
                        onChange={(value: any) => form.setFieldValue("newPoint", value.toString())}
                    />
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 2 }} style={{ display: "flex", alignItems: "center" }}>
                    <Text fw={600}>Trạng thái</Text>
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 4 }}>
                    <MySelect
                        style={{ flex: "1" }}
                        data={Object.keys(ENUM_EVENT_COMPLAINT_STATUS)
                            .filter(key => isNaN(Number(key)))
                            .map(key => ({
                                label: key,
                                value: ENUM_EVENT_COMPLAINT_STATUS[key as keyof typeof ENUM_EVENT_COMPLAINT_STATUS].toString()
                            }))
                        }
                        clearable={false}
                        value={form.values?.status?.toString() || null}
                        onChange={(value: any) => form.setFieldValue("status", parseInt(value))}
                    />
                </Grid.Col>

                <Grid.Col span={{ base: 12, md: 2 }}>
                    <Text fw={600}>Ghi chú</Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 10 }}>
                    <MyTextArea
                        style={{ flex: "1" }}
                        {...form.getInputProps("note")}
                        value={form.values?.note || ""}
                    />
                </Grid.Col>

            </Grid>
        </MyActionIconUpdate>
    )

}