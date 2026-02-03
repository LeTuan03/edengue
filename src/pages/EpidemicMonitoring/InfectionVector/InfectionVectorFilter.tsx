import {Button, Form, Input, Row, Space, Tooltip} from "antd";
import {useTranslation} from "react-i18next";
import {useSelectProvince} from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import {useSelectDistrict} from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import React, {useEffect, useRef, useState} from "react";
import {UseSelectYear} from "@ord-components/forms/select/selectDataSource/useSelectYear";
import Utils from "@ord-core/utils/utils";
import {UseSelectMonth} from "@ord-components/forms/select/selectDataSource/useSelectMonth";
import {IconlyLight} from "@ord-components/icon/IconlyLight";
import {debounce} from "lodash";
import {ISearchProp} from "@ord-components/forms/search/ISearchProp";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";

interface InfectionVectorFilterProp extends ISearchProp {
    onReset?: () => void;
    onChangeMonth?: (d: string) => void;
    isHiddenTitleAddress?: boolean;
}

export const InfectionVectorFilter: React.FC<InfectionVectorFilterProp> = (props: InfectionVectorFilterProp) => {
    const form = Form.useFormInstance();
    const {t} = useTranslation(["common"]);
    const provinceSelect = useSelectProvince('');
    const yearSelects = UseSelectYear();
    const monthSelects = UseSelectMonth(Form.useWatch("year", form));
    const [isHiddenTitleAddress, setIsHiddenTitleAddress] = useState(props.isHiddenTitleAddress);

    const btnSearch = useRef(null);
    const resetClick = () => {
        if (props.onReset) {
            props.onReset();
        }
        if (form) {
            form.setFieldValue('extendResetTick', Number(new Date()));
        }
    }

    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
    }

    // const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    // const setDistrictState = (code: string, value: any) => {
    //     Utils.setDistrictState(code, value, form);
    // }

    const communeOptions = useSelectWard(Form.useWatch("districtCode", form));
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
    }

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);

    useUserMapConfig({form, setDisableRegion, setDisableProvince, setDisableDistrict, setDisableCommune});
    useEffect(() => {
        form.setFieldsValue({
            year: new Date().getFullYear(),
            month: (new Date().getMonth() + 1),
        });
    }, []);

    return (
        <>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('year')}>
                    <Form.Item name='year'>
                        <OrdSelect datasource={yearSelects}></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('month')}>
                    <Form.Item name='month'>
                        <OrdSelect datasource={monthSelects} allowClear></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>

            <ColSpanResponsive span={24}>
                {!isHiddenTitleAddress && <span className={"text-primary font-bold"}>{t('textFilterRegion')}</span>}
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('Province')}>
                    <Form.Item name={'provinceCode'}>
                        <OrdSelect allowClear={true} onChange={setProvinceState}
                                   disabled={disableProvince}
                                   datasource={provinceSelect}/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            {/*<ColSpanResponsive span={6}>*/}
            {/*    <FloatLabel label={t('District')}>*/}
            {/*        <Form.Item name={'districtCode'}>*/}
            {/*            <OrdSelect*/}
            {/*                datasource={districtOptions}*/}
            {/*                onChange={setDistrictState}*/}
            {/*                disabled={disableDistrict}*/}
            {/*                allowClear*/}
            {/*            />*/}
            {/*        </Form.Item>*/}
            {/*    </FloatLabel>*/}
            {/*</ColSpanResponsive>*/}
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('Commune')}>
                    <Form.Item name={'communeCode'}>
                        <OrdSelect
                            datasource={communeOptions}
                            disabled={disableCommune}
                            onChange={setCommuneState}
                            allowClear
                        />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <Space style={{marginTop: 28}}>
                    <Tooltip placement="top" title={t('search')}>
                        <Button type='primary' htmlType={'submit'} className={'search-btn'} ref={btnSearch}
                                style={{width: 104, height: 39}}
                                icon={<>
                                    <IconlyLight width={22} type={'Search.svg'}/>
                                </>}>
                                {t('search')}
                        </Button>
                    </Tooltip>
                    <Tooltip placement="top" title={t('refreshDataTable')}>
                        <Button className={'btn-other'} type='default' style={{width: 140, height: 39}}
                                icon={<IconlyLight width={22} type={'Reload.svg'}/>}
                                onClick={debounce(resetClick, 250)}>
                            {t('resetSearch')}
                        </Button>
                    </Tooltip>
                </Space>
            </ColSpanResponsive>
            <Form.Item name={'provinceId'} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={'districtId'} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={'communeId'} hidden>
                <Input/>
            </Form.Item>

            <Form.Item noStyle name='extendResetTick' hidden>
                <Input/>
            </Form.Item>
        </>
    )
}
