import { Dayjs } from "dayjs";
import { ICommonInputProp } from "@ord-components/forms/model/ICommonInputProp";
import { DisabledDate, FormatType } from "rc-picker/lib/interface";

export interface IOrdDateInputProp extends ICommonInputProp<string | Date | null | any> {
    defaultValue?: Dayjs | null;
    onChange?: (date: Date | null) => void;
    onOk?: (date: Dayjs) => void;
    disabledDate?: DisabledDate<Dayjs>;
    showTime?: boolean
    format?: FormatType<any | Date> | FormatType<any | Date>[] | {
        format: string;
        type?: 'mask';
    };
    hiddenSuffixIcon?: boolean | undefined;
    classNames?: any;
    autoFocus?: boolean;
}
