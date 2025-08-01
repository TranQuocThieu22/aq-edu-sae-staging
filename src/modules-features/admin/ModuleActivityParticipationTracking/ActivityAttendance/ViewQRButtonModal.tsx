"use client"
import { Flex, Group, Paper, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconQrcode } from '@tabler/icons-react';
import { useQuery } from '@tanstack/react-query';
import { MyActionIconModal, MyCenterFull, MyFlexColumn } from 'aq-fe-framework/components';
import { QRCodeSVG } from 'qrcode.react';
import { useEffect, useRef, useState } from 'react';
import { IActivityViewModal } from './Interfaces/IActivityViewModal';


export default function ViewQRButtonModal({ eventValue }: { eventValue: IActivityViewModal }) {
    const EXPIREDTIME = 15
    const ENDPOINT = 'StudentsActivityParticipation/StudentpaticipanThroughQR'

    const [seconds, setSeconds] = useState<number>(EXPIREDTIME);
    const intervalIdRef = useRef<NodeJS.Timeout | null>(null);
    const [qrTime, setQrTime] = useState(new Date().toISOString());

    const params = `?eventId=${eventValue.id}&qrTime=${qrTime.toString()}`;

    const disc = useDisclosure();

    const pdfDataQuery = useQuery({
        queryKey: ['Q_ActivityAttendanceQRScan_pdfData', eventValue.id],
        queryFn: async () => {
            return mockData;
        },
        enabled: disc[0],
    });

    useEffect(() => {
        if (disc[0]) {
            intervalIdRef.current = setInterval(() => {
                setSeconds((prevSeconds) => {
                    if (prevSeconds <= 1) {
                        setQrTime(new Date().toISOString());
                        pdfDataQuery.refetch();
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
    }, [disc, pdfDataQuery]);

    return (
        <Group>
            <MyActionIconModal
                modalSize={"500px"}
                variant="transparent"
                onSubmit={() => { }}
                title="Quét mã QR Code để điểm danh"
                icon={<IconQrcode color="black" style={{ background: 'transparent' }} />} disclosure={disc}            >

                <MyFlexColumn gap={16}>
                    <Flex direction={"column"} gap={8} >
                        <Text fz={"sm"} fw={400} >Điều: {eventValue.maDieu} - {eventValue.tenHoatDong}</Text>
                        <Text fz={"sm"} fw={400} >Đơn vị tổ chức: {eventValue.diaDiemToChuc}</Text>
                        <Text fz={"sm"} fw={400} >Đơn vị ghi nhận: {eventValue.donViGhiNhan}</Text>
                    </Flex>

                    <Paper p="xl" >
                        <MyCenterFull >
                            <QRCodeSVG
                                id="qrcode"
                                value={`https://vp.aqtech.edu.vn:4240/CoreApi/api/${ENDPOINT}${params}`}
                                size={window.innerHeight * 0.4}
                                level={'H'}
                            />
                        </MyCenterFull>
                    </Paper>
                    <MyCenterFull>
                        <Text size='sm' c={'red'}>
                            Mã QR Code tồn tại trong {seconds} giây
                        </Text>
                    </MyCenterFull>
                </MyFlexColumn>
            </MyActionIconModal>
        </Group >
    )
}


const mockData = {
    status: "success",
    message: "Dữ liệu điểm danh giả lập.",
    eventId: 1,
    qrTime: new Date().toISOString()
};