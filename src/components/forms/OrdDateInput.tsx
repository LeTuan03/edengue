import {DatePicker} from "antd";
import * as React from "react";
import {useEffect, useRef, useState} from "react";
import dayjs, {Dayjs} from "dayjs";
import {IOrdDateInputProp} from "@ord-components/forms/model/DateProp";
import {DateIcon} from "@ord-components/icon/DateIcon";
import { useTranslation } from "react-i18next";

const OrdDateInput = (props: IOrdDateInputProp) => {
    const [valueDayjs, setValueDayjs] = useState();
    const datePickerRef = useRef<any>(null);
    const { t } = useTranslation('common');
    useEffect(() => {
        if (!!props.value) {
            // @ts-ignore
            setValueDayjs(dayjs(props.value));
        } else {
            // @ts-ignore
            setValueDayjs(null);
        }
        if (props.autoFocus && datePickerRef.current) {
            datePickerRef.current?.focus();
        }
    }, [props.value, props.autoFocus]);
    const onDateChange = (date: Dayjs, dateString: string | string[]) => {
        if (!date) {
            submitValue(null);
        } else {

            let p_date = date.toDate();
            submitValue(p_date);
        }
    }
    const submitValue = (v: Date | null) => {
        if (props.onChange) {
            props.onChange(v);
        }
    }
    return (<DatePicker style={{width: '100%'}}
                        ref={datePickerRef}
                        className={props.classNames}
                        suffixIcon={!props.hiddenSuffixIcon && <DateIcon/>}
                        format={{
                            format: 'DD/MM/YYYY',
                            type: 'mask',
                        }}
                        placeholder={t('datePlaceholder')}
                        {...props}
                        value={valueDayjs}
                        onChange={(date, dateString) => {
                            onDateChange(date, dateString);
                        }}/>);
}
export default OrdDateInput;
