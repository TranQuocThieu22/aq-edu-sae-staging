import { MyButton } from "@/components/Buttons/Button/MyButton";
import { Switch } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { MyButtonModal, MyCheckbox, MyFlexColumn, MyTextArea } from "aq-fe-framework/components";

export default function ActivityButtonConfirm({ confirm }: { confirm: boolean }) {
    const disclosure = useDisclosure(false);

    return (
        <MyButtonModal
            title="Duyệt hoạt động đăng ký tổ chức"
            variant="transparent"
            label={confirm ? 'Hủy' : 'Duyệt'}
            color={confirm ? 'red' : ''}
            disclosure={disclosure}>
            <MyFlexColumn>
                <Switch label="Duyệt" mt="md" defaultChecked={confirm} />
                <MyTextArea label="Nội dung phản hồi" />
                <MyCheckbox label="Gửi mail thông báo" mt="md" />
                <MyButton crudType="save" onClick={() => disclosure[1].close()}>Lưu</MyButton>
            </MyFlexColumn>
        </MyButtonModal>
    );
}