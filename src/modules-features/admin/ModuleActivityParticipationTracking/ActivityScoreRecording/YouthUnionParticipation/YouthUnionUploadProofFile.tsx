"use client"
import { service_event } from '@/api/services/service_event';
import MyActionIconUpdate from '@/components/ActionIcons/ActionIconCRUD/MyActionIconUpdate';
import MyFileInput from '@/components/Inputs/FileInput/MyFileInput';
import { Group } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useDisclosure } from '@mantine/hooks';
import { IconFileExport } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { IYouthUnionParticipationEventInfoViewModel } from './interfaces/IYouthUnionParticipationViewModel';


export default function YouthUnionUploadProofFile({ eventValue }: { eventValue: IYouthUnionParticipationEventInfoViewModel }) {
    const [fileData, setFileData] = useState<File>();
    const disc = useDisclosure();
    const form = useForm({
        initialValues: {
            eventId: eventValue.id,
            fileName: "",
            fileExtension: "",
            fileBase64String: "",
        },
        validate: {
            fileBase64String: (value) => value ? null : 'Không được để trống',
        }
    })

    const handleFileChange = (file?: File) => {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            const base64 = reader.result?.toString().split(",")[1];
            const extension = file.name.split(".").pop();

            form.setValues({
                fileName: file.name,
                fileExtension: extension || "",
                fileBase64String: base64 || "",
            });
            setFileData(file);
        };

        reader.readAsDataURL(file);
    };

    useEffect(() => {
        if (!disc[0]) {
            form.reset();
            setFileData(undefined);
        }
    }, [disc[0]]);

    return (
        <Group>
            <MyActionIconUpdate
                form={form}
                modalSize={"50%"}
                variant="transparent"
                onSubmit={async () => {
                    await service_event.eventAddFile({
                        eventId: eventValue.id || 0,
                    }, {
                        fileData: [form.values]
                    });
                    disc[1].close();
                }}
                title="Upload file"
                icon={<IconFileExport color="black" />}
                disclosure={disc}
            >
                <MyFileInput label="File minh chứng" value={fileData} placeholder='Chọn file' onChange={(value) => handleFileChange(value || undefined)} />
            </MyActionIconUpdate>
        </Group>
    )
}