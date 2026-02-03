import {AutoComplete} from "antd";
import * as React from "react";
import Utils from "@ord-core/utils/utils";
import {IOrdSelectOption} from "@ord-components/forms/select/OrdSelect";

export const ProductUnitAutoComplete = (props: {
    placeholder?: React.ReactNode;
    style?: React.CSSProperties;
    onChange?: (value: any, option: any | any[]) => void;
    [key: string]: string | unknown;
}) => {
    const units = ['Viên', 'Lọ', 'Chai', 'Thùng', 'Hộp', 'Cái', 'Chiếc'];
    const options: IOrdSelectOption[] = units.map(it => {
        return {
            value: it,
            fts: Utils.toLowerCaseNonAccentVietnamese(it)
        }
    });
    const onSearchOption = (input: any, option?: IOrdSelectOption) => {
        const fts = option?.fts || '';
        return (fts).toLowerCase().includes(Utils.toLowerCaseNonAccentVietnamese(input.toLowerCase()));
    }
    return (
        <AutoComplete
            {...props}
            options={options}
            placeholder={props.placeholder}
            showSearch={true}
            filterOption={(input, option) => onSearchOption(input, option)}
        />
    );
}
