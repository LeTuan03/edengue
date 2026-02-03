import {Button, Space} from "antd";
import {PlusOutlined} from "@ant-design/icons";
import {useTranslation} from "react-i18next";
import React, {MouseEventHandler} from "react";
import {IconlyLight} from "@ord-components/icon/IconlyLight";


const AddNewEntity = (props: {
    disabled?: boolean;
    onClick?: MouseEventHandler<any> | undefined;
}) => {
    const {t} = useTranslation('common');
    return (<>
        <Button type='primary'
                onClick={props?.onClick}
                disabled={props?.disabled}
                icon={<>
                    <IconlyLight width={22} type={'Plus.svg'}/>
                </>}>
            {t('actionBtn.addNew')}
        </Button>
    </>);
}
export default AddNewEntity;
