import { Badge } from "@mantine/core";
import { IconChecks, IconClock, IconHourglass } from "@tabler/icons-react";

export enum EnumCriteriaAssignmentStatus {
    NotStarted = 1,
    InProgress = 2,
    DraftDone = 3,
}

export function Status({ status }: { status: number }) {
    switch (status) {
        case 1:
            return (
                <>
                    <Badge
                        w={"100%"}
                        leftSection={<IconHourglass />}
                        variant="light" color="gray" radius="xs">
                        Chưa bắt đầu
                    </Badge>
                </>
            );
        case 2:
            return (
                <>
                    <Badge
                        w={"100%"}
                        leftSection={<IconClock />}
                        variant="light" color="blue" radius="xs">
                        Đang thực hiện
                    </Badge>
                </>
            );
        case 3:
            return (
                <>
                    <Badge
                        w={"100%"}
                        leftSection={<IconChecks />}
                        variant="light" color="green" radius="xs">
                        Đã hoàn thành
                    </Badge>
                </>
            );

        default:
            return (
                <>
                    <Badge
                        w={"100%"}
                        leftSection={<IconClock />}
                        variant="light" color="blue" radius="xs">
                        Chưa bắt đầu
                    </Badge>
                </>
            );
    }
}