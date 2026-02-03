import {CustomIconComponentProps} from "@ant-design/icons/es/components/Icon";
import Icon from "@ant-design/icons";
import * as React from "react";

const CancelSvg = (data: any) => (
    <>
        <img
            src="/icon-svg/cancel.svg"
            alt="image"/>
    </>
);
export const CancelIcon = (props: Partial<CustomIconComponentProps>) => (
    <Icon component={CancelSvg} {...props} />
);
