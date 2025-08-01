import { Stack, Tabs } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useEffect, useRef, useState } from "react";

import { IBodyDeleteEventRegister, IBodyEventRegister, IEventCreate, service_event } from "@/api/services/service_event";
import { IEvent } from "@/interfaces/event";
import { useDisclosure } from "@mantine/hooks";
import { MyButton, MyButtonModal } from "aq-fe-framework/core";
import { useMyReactMutation } from "aq-fe-framework/hooks";
import { IStudentAffairsOfficeActivityViewModel } from "../interfaces/StudentAffairsOfficeViewModel";
import ExtracurricularPlanInfo from "./TabGeneralInfo/ExtracurricularPlanInfo";
import RegisterObject from "./TabRegisterObject/RegisterObject";

// Types for state
type PendingChangeItem = { toAdd: any[]; toDelete: any[] };
type PendingChangesState = Record<
    "FACULTY" | "MAJOR" | "CLASS" | "STUDENT_LIST",
    PendingChangeItem
>;

interface Props {
    futurePlanId: number;
    values?: IEvent;
}

export default function StudentAffairsOfficeActivityCreateUpdateModal({ futurePlanId, values }: Props) {
    const isUpdate = !!values;
    const disc = useDisclosure();
    const updateEventPayloadMutation = useMyReactMutation({
        axiosFn: (updatePayload: IEvent) => service_event.update(updatePayload),
        mutationType: "update",
        successNotification: "Dữ liệu đã được cập nhật",
    })
    const createFutureEventMutation = useMyReactMutation({
        axiosFn: (updatePayload: IEventCreate) => service_event.createFutureEvent(updatePayload),
        mutationType: "create",
        successNotification: "Dữ liệu đã tạo thành công",
    })
    const createEventRegisterMutation = useMyReactMutation({
        axiosFn: (updatePayload: IEventCreate) => service_event.createEventRegister(updatePayload),
        mutationType: "create",
        successNotification: "Danh sách đối tượng đăng ký cập nhật thành công",
        options: {
            onSuccess: () => {
                disc[1].close()
            }
        }
    })

    // Create form with initial valuess based on whether it's create or update
    const form = useForm<IStudentAffairsOfficeActivityViewModel>({//IStudentAffairsOfficeActivityViewModel
        initialValues: {

            standardId: values?.standardId ?? 0,
            source: values?.source ?? 1,
            registerType: values?.registerType ?? 1,

            eventGroupId: values?.eventGroupId ?? 0,
            quantity: values?.quantity ?? 1,

            name: values?.name || "",

            facultyId: values?.facultyId ?? 0,
            host: values?.host ?? 0,
            reviewedBy: values?.reviewedBy ?? 0,
            completedBy: values?.completedBy ?? 0,
            address: values?.address ?? 0,
            session: values?.session ?? 1,
            futurePlanId: futurePlanId,

            isTemplate: values?.isTemplate ?? false,
            isCompleted: values?.isCompleted ?? false,
            isRequired: values?.isRequired ?? false,

            minPoint: values?.minPoint ?? 0,
            maxPoint: values?.maxPoint ?? 1,

            startDate: values?.startDate ?? new Date().toISOString(),
            endDate: values?.endDate
                ? new Date(values.endDate).toISOString()
                : new Date(new Date().getFullYear(), 11, 31).toISOString(),
        },
        validate: {
            standardId: (value) => (!value ? 'Vui lòng chọn điều' : null),
            source: (value) => (!value ? "Vui lòng chọn nguồn ghi nhận" : null),
            registerType: (value) => (!value ? "Vui lòng chọn đối tượng đăng ký" : null),

            eventGroupId: (value) => (!value ? "Vui lòng chọn nhóm hoạt động" : null),
            quantity: (value) => {
                if (value === null || value === undefined) {
                    return "Vui lòng nhập số lượng";
                }
                if (value <= 0) return "Số lượng phải lớn hơn 0";
                return null;
            },

            name: (value) => (!value ? "Vui lòng nhập tên hoạt động" : null),

            host: (value) => !value ? 'Đơn vị tổ chức không được để trống' : null,
            reviewedBy: (value) => !value ? "Đơn vị ghi nhận không được để trống" : null,
            completedBy: (value) => !value ? 'Đơn vị công nhận không được để trống' : null,

            session: (value) => (!value ? "Vui lòng chọn buổi" : null),

            minPoint: (value) => {
                if (value === null || value === undefined) {
                    return "Điểm tối thiểu không được để trống";
                }
                if (value < 0) return "Điểm tối thiểu không được âm";
                if (value > 100) return "Điểm tối thiểu không được vượt quá 100";
                return null;
            },

            maxPoint: (value, values) => {
                if (!value || value <= 0) return "Điểm tối đa phải lớn hơn 0";
                if (value > 100) return "Điểm tối đa không được vượt quá 100";
                if (values.minPoint && value < values.minPoint) {
                    return "Điểm tối đa phải lớn hơn hoặc bằng điểm tối thiểu";
                }
                return null;
            },
        },
    });

    // Hold main info in ref
    const mainInfoRef = useRef<any>(form.values);

    // Pending changes per target
    const [pendingChangesByTarget, setPendingChangesByTarget] = useState<PendingChangesState>({
        FACULTY: { toAdd: [], toDelete: [] },
        MAJOR: { toAdd: [], toDelete: [] },
        CLASS: { toAdd: [], toDelete: [] },
        STUDENT_LIST: { toAdd: [], toDelete: [] },
    });

    // Tabs
    const [activeTab, setActiveTab] = useState<string | null>("info");
    const [loading, setLoading] = useState(false);

    // Update form valuess when values prop changes
    useEffect(() => {
        if (values) {
            const convertedValues = {
                ...values,
                startDate: values.startDate ?? "",
                endDate: values.endDate ?? "",
            };
            form.setValues(convertedValues);
        }
    }, [values]);

    // Final save handler
    const handleSave = async (values: any) => {
        if (form.validate().hasErrors) {
            return;
        }

        mainInfoRef.current = form.values;

        const payload = {
            ...mainInfoRef.current,
            ...(isUpdate && { id: values.id }), // Include ID for updates
            // registerObjects: {
            //     toAdd: currentChanges.toAdd,
            //     toDelete: currentChanges.toDelete,
            // },
        };

        setLoading(true);
        let event = null

        // de fix sau
        if (isUpdate) {
            event = await service_event.update(payload);
            const eventRegisterDeleteBody: IBodyDeleteEventRegister = {
                eventId: form.values.id,
                facultyIds: pendingChangesByTarget["FACULTY"].toDelete.map((item) => item.id),
                majorsIds: pendingChangesByTarget["MAJOR"].toDelete.map((item) => item.id),
                classIds: pendingChangesByTarget["CLASS"].toDelete.map((item) => item.id),
                studentIds: pendingChangesByTarget["STUDENT_LIST"].toDelete.map((item) => item.id)
            }
            service_event.deleteListEventRegisters(eventRegisterDeleteBody);
        }
        else {
            event = await service_event.createFutureEvent(payload);
        }

        if (isUpdate && form.values.registerType === 1) {
            updateEventPayloadMutation.mutate(payload)
        }
        else if (!isUpdate && form.values.registerType === 1) {
            createFutureEventMutation.mutate(payload)
        }

        const eventRegisterBody: IBodyEventRegister = {
            isEnabled: true,
            eventId: event.data.data.id,
            registerType: form.values.registerType,
            facultyIds: [],
            majorIds: [],
            classIds: [],
            studentIds: []
        }

        switch (form.values.registerType) {
            case 2:
                eventRegisterBody.facultyIds = pendingChangesByTarget["FACULTY"].toAdd.map((item) => item.id)
                break;
            case 3:
                eventRegisterBody.majorIds = pendingChangesByTarget["MAJOR"].toAdd.map((item) => item.id)
                break;
            case 4:
                eventRegisterBody.classIds = pendingChangesByTarget["CLASS"].toAdd.map((item) => item.id)
                break;
            case 5:
                eventRegisterBody.studentIds = pendingChangesByTarget["STUDENT_LIST"].toAdd.map((item) => item.id)
                break;
            default:
                break;
        }
        createEventRegisterMutation.mutate(eventRegisterBody)
        setPendingChangesByTarget({
            FACULTY: { toAdd: [], toDelete: [] },
            MAJOR: { toAdd: [], toDelete: [] },
            CLASS: { toAdd: [], toDelete: [] },
            STUDENT_LIST: { toAdd: [], toDelete: [] },
        });
        return;
    };

    return (
        <MyButtonModal
            isActionIcon={values ? true : false}
            actionIconProps={{
                actionType: "update"
            }}
            buttonProps={{
                actionType: "create"
            }}
            modalProps={{
                size: "100%",
                centered: true,
            }}
            disclosure={disc}
        >
            <form onSubmit={form.onSubmit((values) => handleSave(values))}>
                <Stack>
                    <Tabs variant="pills" value={activeTab} onChange={setActiveTab}>
                        <Tabs.List>
                            <Tabs.Tab value="info">Thông tin kế hoạch</Tabs.Tab>
                            <Tabs.Tab value="objects">Đối tượng đăng ký</Tabs.Tab>
                        </Tabs.List>

                        {/* Tab 1: Main Info */}
                        <Tabs.Panel value="info">
                            <ExtracurricularPlanInfo disclosure={disc} form={form} isUpdate={isUpdate} />
                        </Tabs.Panel>

                        {/* Tab 2: Register Objects */}
                        <Tabs.Panel value="objects">
                            <RegisterObject
                                form={form}
                                pendingChangesByTarget={pendingChangesByTarget}
                                setPendingChangesByTarget={setPendingChangesByTarget}
                            />
                        </Tabs.Panel>
                    </Tabs>
                    <MyButton actionType="save" />
                </Stack>

            </form>
        </MyButtonModal>
    );
}