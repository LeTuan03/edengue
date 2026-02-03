import {CustomIconComponentProps} from "@ant-design/icons/es/components/Icon";
import Icon from "@ant-design/icons";
import * as React from "react";

const MaterialSvg = (data: any) => (
    <>
        <img
            src="/icon-svg/material.svg"
            alt="image"/>
    </>
);
export const MaterialIcon = (props: Partial<CustomIconComponentProps>) => (
    <Icon component={MaterialSvg} {...props} />
);
