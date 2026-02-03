import { Button, Space } from "antd";
import { useTranslation } from "react-i18next";
import { throttle } from "lodash";
import { IconlyLight } from "@ord-components/icon/IconlyLight";

const ExportExcelBtn = (props: {
    disabled?: boolean;
    onClick: () => void;
}) => {
    const { t } = useTranslation('common');
    const onOkClick = () => {
        props.onClick();
    }
    const handlerClick = throttle(onOkClick, 1000);
    return (<>
        <Button type='primary'
            onClick={handlerClick}
            disabled={props?.disabled}
            icon={<>
                <IconlyLight width={22} type={'action-download-white.svg'} />
            </>}>
            {t('actionBtn.exportExcelReport')}
        </Button>
    </>);
}
export default ExportExcelBtn;
