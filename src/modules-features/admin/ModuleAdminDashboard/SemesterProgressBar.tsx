import { Box, Flex, Group, Progress, Text } from "@mantine/core";
import { useState } from "react";

export default function SemesterProgressBar() {
    const [semesterPercentage, setSemesterPercentage] = useState(100);
    return (
        <>
            <Flex
                direction={"column"}
                mx={"7px"}
            >
                <Group>
                    <Text
                        fw={700}
                    >
                        Tiến độ học kỳ
                    </Text>
                </Group>
                <Box>
                    <Group
                        gap={1}
                        ml={`calc(${semesterPercentage}% - 24px)`}
                    // wrap="wrap"
                    // pos="relative"
                    // style={{ left: `calc(${semesterPercentage}% - 24px)` }}
                    >

                        <Text
                            w={"50%"}
                            c="dimmed"
                            fz="sm"
                            style={{
                                textWrap: 'nowrap',
                            }}
                        >
                            Hiện tại
                        </Text>
                        <Text
                            px={'sm'}
                            w={"50%"}
                            c="dimmed"
                            fw={700}
                            fz="sm"
                        >
                            {semesterPercentage}%
                        </Text>
                    </Group>
                </Box>

                <Progress value={semesterPercentage} mt={5} />

                <Group justify="space-between" mt="xs">
                    <Text fz="sm" c="dimmed">
                        15/08/2024
                    </Text>
                    <Text fz="sm" c="dimmed">
                        30/01/2025
                    </Text>
                </Group>

            </Flex>
        </>
    )
}