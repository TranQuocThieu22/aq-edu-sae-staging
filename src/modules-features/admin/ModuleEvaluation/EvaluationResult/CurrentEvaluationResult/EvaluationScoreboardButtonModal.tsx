import { service_ranking } from "@/api/services/service_ranking";
import { MyButton } from "@/components/Buttons/Button/MyButton";
import { KEYVALUE_COLORS } from "@/constants/key-value/color";
import { IReportCurrentPlan } from "@/interfaces/ranking";
import {
  Box,
  Flex,
  Group,
  Table,
  Text
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconX } from "@tabler/icons-react";
import {
  MyButtonModal,
  MyButtonPrintPDF,
  MyFlexColumn,
  MyHtmlWrapper
} from "aq-fe-framework/components";
import { useMyReactQuery } from "aq-fe-framework/hooks";
import { useStore_Permission } from "aq-fe-framework/stores";

export default function EvaluationScoreboardButtonModal({ reportCurrentPlan }: { reportCurrentPlan: IReportCurrentPlan }) {
  const disc = useDisclosure();
  const permissionStore = useStore_Permission();

  const queryStudentRankingInit = useMyReactQuery({
    queryKey: ["EvaluationScoreboardButtonModal_Detail_StudentRankingInit", reportCurrentPlan.studentId,],
    axiosFn: () => service_ranking.getStudentRankingInit(
      { studentId: reportCurrentPlan.studentId, isPreview: true },
    ),
    options: { enabled: !!disc[0] }
  });

  const renderStudentInfo = () => (
    <Box p="md" w="100%">
      <Text fw={700} size="lg" c="blue" ta="center" mb="md">
        THÔNG TIN SINH VIÊN
      </Text>
      <Flex direction={{ base: "column", sm: "row" }} gap="md" wrap="wrap">
        <Box>
          <Text fw={500}>Mã sinh viên: <Text fw={700} span>{reportCurrentPlan.studentCode}</Text></Text>
          <Text mt="xs" fw={500}>Họ và tên: <Text fw={700} span>{reportCurrentPlan.studentName}</Text></Text>
        </Box>
        <Box>
          <Text fw={500}>Khoa: <Text fw={700} span>{/* Optional faculty name */}</Text></Text>
          <Text mt="xs" fw={500}>Điểm tích lũy: <Text fw={700} span>{queryStudentRankingInit.data?.totalPoint}</Text></Text>
        </Box>
        <Box>
          <Text fw={500}>Xếp loại: <Text fw={700} span>{queryStudentRankingInit.data?.rateName}</Text></Text>
        </Box>
      </Flex>
    </Box>
  );

  const renderRankingTable = () => {
    const rows = queryStudentRankingInit.data?.activityStudentInfoViewModels.flatMap((category) => [
      <Table.Tr key={category.standardId} bg="gray.0">
        <Table.Td px="xs" bg={KEYVALUE_COLORS.mantineBackgroundSecondary} style={{ border: "1px solid lightgray" }}>
          <MyHtmlWrapper html={`${category.standardId}. ${category.standardName}`} />
        </Table.Td>
        <Table.Td ta="center" px="xs" bg={KEYVALUE_COLORS.mantineBackgroundSecondary} style={{ border: "1px solid lightgray" }}>
          <Text fw={600}>{category.standardMaxpoint}</Text>
        </Table.Td>
        <Table.Td ta="center" px="xs" bg={KEYVALUE_COLORS.mantineBackgroundSecondary} style={{ border: "1px solid lightgray" }}>
          <Text fw={600}>{category.maxPoint}</Text>
        </Table.Td>
      </Table.Tr>,
      ...category.evidences.map((e, idx) => (
        <Table.Tr key={`${category.standardId}-${idx}`}>
          <Table.Td pl={20} px="xs" style={{ border: "1px solid lightgray" }}>
            <MyHtmlWrapper html={e.eventName} />
          </Table.Td>
          <Table.Td ta="center" px="xs" style={{ border: "1px solid lightgray" }}>{e.maxPoint}</Table.Td>
          <Table.Td ta="center" px="xs" style={{ border: "1px solid lightgray" }}>
            <MyFlexColumn gap="0">
              <Text>{e.point}</Text>
              {!e.isApply && <Text>(Chờ xác nhận)</Text>}
            </MyFlexColumn>
          </Table.Td>
        </Table.Tr>
      ))
    ]);

    const totalStandardPoint = queryStudentRankingInit.data?.activityStudentInfoViewModels.reduce(
      (sum, category) => sum + category.standardMaxpoint,
      0
    );

    return (
      <Table withColumnBorders highlightOnHover style={{ border: "1px solid lightgray" }}>
        <Table.Thead>
          <Table.Tr>
            <Table.Th w="60%" ta="center" px="xs">Nội dung đánh giá</Table.Th>
            <Table.Th w="20%" ta="center" px="xs">Điểm</Table.Th>
            <Table.Th w="20%" ta="center" px="xs">Điểm đánh giá rèn luyện</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {rows}
          <Table.Tr bg={KEYVALUE_COLORS.mantineBackgroundPrimary}>
            <Table.Td px="xs"><Text fw={700} ta="center">Tổng điểm:</Text></Table.Td>
            <Table.Td ta="center" px="xs"><Text fw={700}>{totalStandardPoint}</Text></Table.Td>
            <Table.Td ta="center" px="xs"><Text fw={700}>{queryStudentRankingInit.data?.totalPoint}</Text></Table.Td>
          </Table.Tr>
        </Table.Tbody>
      </Table>
    );
  };

  const renderContent = () => (
    <Group p="md">
      {renderStudentInfo()}
      {renderRankingTable()}
    </Group>
  );

  const renderContentModal = () => {
    if (queryStudentRankingInit.isLoading) return <Text>Đang tải dữ liệu...</Text>;
    if (queryStudentRankingInit.isError) return <Text>Không có dữ liệu</Text>;

    return (
      <>
        {renderContent()}
        <Group mt="md" justify="flex-end">
          {permissionStore.state.currentPermissionPage?.isPrint &&
            <MyButtonPrintPDF w={100} contentToPrint={renderContent()} >In</MyButtonPrintPDF>
          }
          <MyButton w={100} leftSection={<IconX />} color="red" onClick={disc[1].close}>Đóng</MyButton>
        </Group>
      </>
    );
  };

  return (
    <MyButtonModal
      title="Bảng điểm"
      label="Xem"
      modalSize="70%"
      disclosure={disc}
      hidden={!permissionStore.state.currentPermissionPage?.isRead}
    >
      {renderContentModal()}
    </MyButtonModal>
  );
}
