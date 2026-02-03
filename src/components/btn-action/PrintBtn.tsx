import {Button, Space} from "antd";
import {useTranslation} from "react-i18next";
import {throttle} from "lodash";
import { IconlyLight } from "@ord-components/icon/IconlyLight";

const PrintBtn = (props: {
    disabled?: boolean;
    onClick: () => void;
}) => {
    const {t} = useTranslation('common');
    const onOkClick = () => {
        props.onClick();
    }
    const handlerClick = throttle(onOkClick, 1000);
    return (<>
        <Button onClick={handlerClick}  type="default"  className="btn-other" style={{width:140}}
                disabled={props?.disabled}>
            <Space>
                <IconlyLight width={22} type={'action-printer.svg'}/>
            </Space>
            {t('actionBtn.printReport')}
        </Button>
    </>);
}
export default PrintBtn;
