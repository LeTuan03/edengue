import {Button, Space} from "antd";
import {CloseOutlined} from "@ant-design/icons";
import {useTranslation} from "react-i18next";


const ModalCloseBtn = (props: {
    disabled?: boolean;
    onClick: () => void;
    text?: string;
}) => {
    const {t} = useTranslation('common');
    const onOkClick = () => {
        props.onClick();
    }
    return (<>
        <Button onClick={onOkClick}
                disabled={props?.disabled}>
            <Space>
                <CloseOutlined/>
            </Space>
            {!!props.text ? props.text : t('closeModal')}
        </Button>
    </>);
}
export default ModalCloseBtn;
