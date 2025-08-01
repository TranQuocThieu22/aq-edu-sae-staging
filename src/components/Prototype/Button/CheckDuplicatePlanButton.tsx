import { Button } from "@mantine/core";
import { notifications } from "@mantine/notifications";

export default function CheckDuplicatePlanButton() {
  const handleOnClick = () => {
    notifications.show({
      title: "Thông báo",
      message: "Chức năng này chưa được triển khai.",
      color: "blue",
    });
  }
  return (
    <Button
      color="blue"
      onClick={handleOnClick}
    >
      Kiểm trùng kế hoạch
    </Button>
  );
}