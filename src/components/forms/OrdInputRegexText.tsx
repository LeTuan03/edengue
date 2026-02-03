import {Input, InputProps} from "antd";
import * as React from "react";

interface IOrdInputRegexTextProp extends InputProps {
    regex: RegExp;
    firstFocusRef?: React.MutableRefObject<null>
}

const OrdInputRegexText = (props: IOrdInputRegexTextProp) => {
    const {firstFocusRef, onChange} = props;
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let {value: inputValue} = e.target;
        if (props.regex.test(inputValue)) {
            // @ts-ignore
            onChange(inputValue);
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        const pastedText = e.clipboardData.getData("text");
        if (!props.regex.test(pastedText)) {
            e.preventDefault();
        }
    };

    return (<>
        <Input ref={firstFocusRef}
               {...props}
               onPaste={handlePaste}
               onChange={handleChange} allowClear/>
    </>);
}
export default OrdInputRegexText;
