import * as React from "react";
import {useEffect, useState} from "react";
import './index.scss'
import {Space} from "antd";

interface PropType {
    label?: React.ReactNode;
    children: any;
    required?: boolean;
    style?: React.CSSProperties;
    isHorizontal?: boolean;
}

const FloatLabel = (props: PropType) => {
    const [focus, setFocus] = useState(false);
    const {
        children, label, required, ...otherProps
    } = props;
    useEffect(() => {

    }, []);
    return <div
        className={props.isHorizontal ? "flex items-start" : ""}
        onBlur={() => setFocus(false)}
        onFocus={() => setFocus(true)}
        style={props.style}
    >
        {
            (<>
                <label className={props.isHorizontal ? "w-1/2 mb-2 as-label" : "as-label"}>
                    {label} {
                    required && <Space><span className='text-red-500'>*</span></Space>
                }
                </label>
            </>)
        }
        {children}
    </div>;
}
export default FloatLabel;
