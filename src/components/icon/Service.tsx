import {CustomIconComponentProps} from "@ant-design/icons/es/components/Icon";
import Icon from "@ant-design/icons";
import * as React from "react";

const ServiceSvg = (data: any) => (
    <>
        <img
            src="/icon-svg/service.svg"
            alt="image"/>
    </>
);
export const ServiceIcon = (props: Partial<CustomIconComponentProps>) => (
    <Icon component={ServiceSvg} {...props} />
);
