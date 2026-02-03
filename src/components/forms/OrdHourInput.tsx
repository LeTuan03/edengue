import {TimePicker} from "antd";
import * as React from "react";
import {useEffect, useState} from "react";
import {Dayjs} from "dayjs";
import {DateIcon} from "@ord-components/icon/DateIcon";
import {ICommonInputProp} from "@ord-components/forms/model/ICommonInputProp";
import DateUtil from "@ord-core/utils/date.util";

const OrdHourInput = (props: ICommonInputProp<string | Date | null | any>) => {
    const [valueDatejs, setValueDatejs] = useState<any>();

    useEffect(() => {
        if (!!props.value) {
            setValueDatejs(DateUtil.createDateWithTime(props.value));
        } else {
            // @ts-ignore
            setValueDatejs(null);
        }
    }, [props.value]);

    const changeTime = (date: Dayjs, dateString: string | string[]) => {
        if (!date) {
            submitValue(null);
        } else {
            let p_date = date.toDate();
            submitValue(DateUtil.toFormat(p_date, "HH:mm"));
        }
    }

    const submitValue = (v: string | null) => {
        if (props.onChange) {
            props.onChange(v);
        }
    }
    return (<TimePicker suffixIcon={<DateIcon/>} showSecond={false} value={valueDatejs} disabled={props.disabled}
                        placeholder={'HH:mm'} onChange={changeTime} style={{width: "100%"}}/>);
}

export default OrdHourInput;
