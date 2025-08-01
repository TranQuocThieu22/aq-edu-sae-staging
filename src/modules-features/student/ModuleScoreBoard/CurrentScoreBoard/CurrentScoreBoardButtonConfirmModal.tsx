import baseAxios from "@/api/config/baseAxios";
import { Flex, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { IconAlertCircleFilled, IconCheck, IconX } from "@tabler/icons-react";
import { useMutation } from "@tanstack/react-query";
import { MyButton, MyButtonModal, MyFlexRow } from "aq-fe-framework/components";



export default function CurrentScoreBoardButtonConfirmModal({ points }: { points: Record<string, number | null> }) {
  const disc = useDisclosure();
  const confirmMutation = useMutation(
    {
      // mutationFn: async (data: Record<string, number>) => {
      //   const response = await baseAxios.post("/Ranking/StudentResult", {
      //     points: data
      //   });
      //   return response.data;
      // },
      mutationFn: async (body: any) => {
        const response = await baseAxios.post("/Ranking/StudentResult", body);
        return response.data;
      },
      onSuccess: () => {
        notifications.show({
          title: 'Cập nhật thành công',
          message: 'Dữ liệu đã được lưu thành công',
          color: 'green'
        })
        disc[1].close();
      },
      onError: (error) => {
        notifications.show({
          title: 'Cập nhật thất bại',
          message: 'Dữ liệu chưa được lưu thành công',
          color: 'red'
        })
      }
    }
  );

  const handleConfirm = () => {
    // confirmMutation.mutate(points);
    confirmMutation.mutate({});
  }

  return (
    <MyButtonModal
      disclosure={disc}
      leftSection={<IconCheck size={14} />}
      label="Xác nhận điểm"
      color="blue"
      title="Thông báo"
    >
      <MyFlexRow gap="3" >
        <IconAlertCircleFilled color="orange" size="20px" />
        <Text>
          Vui lòng kiểm tra dữ liệu trước khi lưu
        </Text>
      </MyFlexRow>
      <Flex justify="flex-end" gap="sm">
        <MyButton color="green" leftSection={<IconCheck />} onClick={handleConfirm} >Đồng ý</MyButton>
        <MyButton leftSection={<IconX />} onClick={disc[1].close}>Đóng</MyButton>
      </Flex>
    </MyButtonModal>
  );
}