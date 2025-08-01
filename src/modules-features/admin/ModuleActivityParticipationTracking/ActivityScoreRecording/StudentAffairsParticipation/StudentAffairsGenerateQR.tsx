"use client"
import { MyActionIconModal } from '@/components/ActionIcons/ActionIconModal/MyActionIconModal';
import MyCenterFull from '@/components/CenterFull/MyCenterFull';
import { Card, Group, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconQrcode } from '@tabler/icons-react';
import { MyHtmlWrapper } from 'aq-fe-framework/components';
import { QRCodeSVG } from 'qrcode.react';
import { useEffect, useRef, useState } from 'react';
import { IStudentAffairsParticipationEventInfoViewModel } from './interfaces/IStudentAffairsParticipationViewModel';

export default function StudentAffairsGenerateQR({ eventValue }: { eventValue: IStudentAffairsParticipationEventInfoViewModel }) {
    const EXPIREDTIME = 15

    const [seconds, setSeconds] = useState<number>(EXPIREDTIME);
    const intervalIdRef = useRef<NodeJS.Timeout | null>(null);
    const [qrTime, setQrTime] = useState(new Date().toISOString());

    const disc = useDisclosure();

    useEffect(() => {
        if (disc[0]) {
            intervalIdRef.current = setInterval(() => {
                setSeconds((prevSeconds) => {
                    if (prevSeconds <= 1) {
                        setQrTime(new Date().toISOString());
                        return EXPIREDTIME;
                    }
                    return prevSeconds - 1;
                });
            }, 1000);
        } else {
            clearInterval(intervalIdRef.current!);
            setSeconds(EXPIREDTIME);
        }

        return () => {
            clearInterval(intervalIdRef.current!);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [disc[0]]);

    return (
        <Group>
            <MyActionIconModal
                modalSize={"40%"}
                variant="transparent"
                onSubmit={() => { }}
                title="Quét Mã QR Code dưới để điểm danh"
                icon={<IconQrcode color="black" style={{ background: 'transparent' }} />}
                disclosure={disc}
            >
                <Text mt="md" fw={500}>Điều:{eventValue.standardCode}</Text>
                <MyHtmlWrapper html={eventValue.name!} />

                <Text mt="md" fw={500}>Đơn vị tổ chức: {eventValue.hostName}</Text>

                <MyCenterFull>
                    <Card>
                        <QRCodeSVG
                            id="qrcode"
                            value={`${window.location.origin}/student/student-paticipan-through-qr?eventId=${eventValue.id}&qrTime=${qrTime.toString()}`}
                            size={window.innerHeight * 0.4}
                            level={'H'}
                        />
                    </Card>
                </MyCenterFull>

                <MyCenterFull >
                    <Text mt="md" c={seconds <= 5 ? 'red' : 'green'}>
                        Mã QR tồn tại trong {seconds} Giây
                    </Text>
                </MyCenterFull >

            </MyActionIconModal >
        </Group >
    )
}