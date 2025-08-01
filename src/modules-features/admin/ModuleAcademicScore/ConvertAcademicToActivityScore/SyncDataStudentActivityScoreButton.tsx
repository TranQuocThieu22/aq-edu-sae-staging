'use client'

import { Flex, Group, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconAlertTriangle } from "@tabler/icons-react";
import { MyButton, MyButtonModal } from "aq-fe-framework/components";

export default function SyncDataStudentActivityScoreButton() {
    const dics = useDisclosure();
    return <>
        <MyButtonModal
            disclosure={dics}
            title="Xác nhận xóa dữ liệu?"
            label="Đồng bộ"
            color="green"
        >
            <Flex
                justify="flex-start"
                align="center"
                direction="row"
            >
                <IconAlertTriangle style={{ width: "7.5rem", height: "4.5rem", paddingRight: "1rem" }} color="#FFAF00" />
                <Text>{'"Việc đồng bộ này sẽ cập nhật lại toàn bộ dữ liệu quy đổi theo dữ liệu điểm mới nhất. Bạn có chắc chắn muốn tiếp tục?"'}</Text>
            </Flex>
            <Group mt="md" justify="center" gap="xl">
                <MyButton crudType="default" color="green" onClick={() => dics[1].close()}>Xác nhận</MyButton>
                <MyButton crudType="default" color="gray" onClick={() => dics[1].close()}>Hủy thao tác</MyButton>
            </Group>
        </MyButtonModal>
    </>
}