import {Button, Space} from "antd";
import {FileExcelOutlined} from "@ant-design/icons";
import {useTranslation} from "react-i18next";
import {throttle} from "lodash";
import { IconlyLight } from "@ord-components/icon/IconlyLight";

const ImportExcelBtn = (props: {
    disabled?: boolean;
    onClick: () => void;
}) => {
    const {t} = useTranslation('common');
    const onOkClick = () => {
        props.onClick();
    }
    const handlerClick = throttle(onOkClick, 1000);
    return (<>
        <Button onClick={handlerClick}  type="default"  className="btn-other" style={{width:160}}
                disabled={props?.disabled}>
            <Space>
                <IconlyLight width={22} type={'action-import-excel.svg'}/>
            </Space>
            {t('actionBtn.importExcel')}
        </Button>
    </>);
}
export default ImportExcelBtn;
