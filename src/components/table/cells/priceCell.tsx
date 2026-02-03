import React, {useEffect, useState} from "react";
import {NumericFormat} from "react-number-format";
import Utils from "@ord-core/utils/utils";

export const PriceCell = (props: {
    value?: number | null | undefined,
    className?: string | undefined,
    fixed?: number,
    isDisplayEmpty?: boolean | undefined,
    viewRawValue?: boolean | undefined,
}) => {
    const {value, fixed, isDisplayEmpty = false, viewRawValue = false, ...rest} = props;
    const [displayValue, setDisplayValue] = useState('0');
    useEffect(() => {
        if (value == 0) {
            setDisplayValue(isDisplayEmpty ? '' : '0');
        }
        if (!!value) {
            if (viewRawValue) {
                setDisplayValue(value + '');
            } else {
                setDisplayValue(Utils.parseFloatWithFixed(value, fixed) + '');
            }
        }
    }, [value]);
    return (
        <>
            <NumericFormat {...rest} value={displayValue} displayType={'text'}
                           thousandSeparator={true}/>
        </>);

}
