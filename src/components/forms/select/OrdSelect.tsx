import {observer} from "mobx-react-lite";
import {Select} from "antd";
import * as React from "react";
import {useEffect, useRef, useState} from "react";
import {BaseOptionType, DefaultOptionType} from "rc-select/lib/Select";
import Utils from "@ord-core/utils/utils";
import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import {useTranslation} from "react-i18next";
import {RenderNode} from "@ord-components/forms/model/ICommonInputProp";
import type {FlattenOptionData} from "rc-select/lib/interface";
import '../form.scss';

export interface IOrdSelectProp extends IBaseOrdSelectProp {
    datasource: SelectDataSource;
}

export interface IBaseOrdSelectProp {
    placeholder?: React.ReactNode;
    disabled?: boolean;
    loading?: boolean;
    onChange?: (value: any, option: IOrdSelectOption | IOrdSelectOption[]) => void;
    defaultValue?: any | null;
    mode?: 'multiple' | 'tags';
    value?: any;
    newOption?: IOrdSelectOption;
    allowClear?: boolean | {
        clearIcon?: RenderNode;
    };
    dropdownRender?: (menu: React.ReactElement) => React.ReactElement;
    optionRender?: (oriOption: FlattenOptionData<any>, info: {
        index: number;
    }) => React.ReactNode;
    autoFocus?: boolean;
    maxTagCount?: number | 'responsive', 
    maxTagTextLength?: number;
    maxTagPlaceholder?: React.ReactNode | ((omittedValues: any[]) => React.ReactNode);
}

export interface IOrdSelectOption extends BaseOptionType {
    label?: React.ReactNode;
    value?: string | number | boolean | null;
    children?: Omit<DefaultOptionType, 'children'>[];
    fts?: string | null;

}

const OrdSelect = (props: IOrdSelectProp) => {
    const [options, setOptions] = useState<IOrdSelectOption[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [value, setValue] = useState<any>(null);
    const {newOption, ...rest} = props;
    const onSearchOption = (input: any, option?: IOrdSelectOption) => {
        const fts = option?.fts || '';
        return (fts).toLowerCase().includes(Utils.toLowerCaseNonAccentVietnamese(input.toLowerCase()));
    }
    const {t} = useTranslation();
    const selectRef = useRef<any>(null);
    useEffect(() => {
        setOptions(props.datasource.data || []);
        setLoading(props.datasource.isPending || false);
    }, [props.datasource]);

    useEffect(() => {
        if (props.autoFocus) {
            // Tự động focus khi component được render

            setTimeout(() => {
                if (selectRef.current) {
                    selectRef.current.focus();
                }
            }, 600)
        }

    }, [props.autoFocus]);
    useEffect(() => {
        if (newOption && !!newOption.value) {
            setOptions([newOption, ...(options || [])]);
        }
    }, [newOption]);


    return (<>
        <Select className='w-full ord-select'
                {...rest}
                ref={selectRef}
                placeholder={props.placeholder || t('filterSelectCommonPlaceholder')}
                options={options}
                loading={loading}
                showSearch
                filterOption={(input, option) => onSearchOption(input, option)}
        />

    </>);
}
export default observer(OrdSelect);
