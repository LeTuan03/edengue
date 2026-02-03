import {CustomIconComponentProps} from "@ant-design/icons/es/components/Icon";
import Icon from "@ant-design/icons";
import * as React from "react";

const GoodSvg = (data: any) => (
    <>
        <img
            src="/icon-svg/goods.svg"
            alt="image"/>
    </>
);
export const GoodIcon = (props: Partial<CustomIconComponentProps>) => (
    <Icon component={GoodSvg} {...props} />
);
