import { Card, Flex, Text } from "@mantine/core"
import { IAccount } from "aq-fe-framework/interfaces"

export default function ParticipationMonitoringCardInfo({ student }: { student: IAccount }) {
    return (
        student && <Card w={'50%'}>
            <Text mb={10} fz={'lg'} fw={'bold'}>Thông tin sinh viên</Text>
            <Flex direction={'row'} gap={10}>
                <Flex direction={'column'} gap={10} ml={10}>
                    <Text fw={'bold'}>Họ và tên: {student.fullName}</Text>
                    <Text>Mã số sinh viên: {student.code}</Text>
                    <Text>Khoa: {student.facultyName}</Text>
                </Flex>
            </Flex>
        </Card>
    )
}