// @ts-ignore

import React, {forwardRef, useImperativeHandle, useRef} from "react";
import {Button, Form, Input, Space, Tooltip} from "antd";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import {useTranslation} from "react-i18next";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import {useSelectProvince} from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import {useSelectDistrict} from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";
import Utils from "@ord-core/utils/utils";
import {IconlyLight} from "@ord-components/icon/IconlyLight";
import {debounce} from "lodash";

export const HamletFilter = forwardRef((props: {
    onReset?: () => void;
}, ref) => {
    const form = Form.useFormInstance();
    const {t: tCommon} = useTranslation("common")
    const {t} = useTranslation(["hamlet"]);

    const provinceSelect = useSelectProvince('');
    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
    }

    // const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    // const setDistrictState = (code: string, value: any) => {
    //     Utils.setDistrictState(code, value, form);
    // }

    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
    }
    const resetClick = () => {
        if (props.onReset) {
            props.onReset();
        }
        if (form) {
            form.setFieldValue('extendResetTick', Number(new Date()));
        }
    }
    const btnSearch = useRef(null);

    useImperativeHandle(ref, () => ({
        getValues: () => form.getFieldsValue()
    }));

    return (
        <>
            <ColSpanResponsive span={4}>
                <FloatLabel label={t('Province')}>
                    <Form.Item name={'provinceCode'}>
                        <OrdSelect placeholder={tCommon('filterSelectAllPlaceholder')} allowClear={true}
                                   onChange={setProvinceState}
                                   datasource={provinceSelect}/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            {/*<ColSpanResponsive span={8}>*/}
            {/*    <FloatLabel label={t('District')}>*/}
            {/*        <Form.Item name={'districtCode'}>*/}
            {/*            <OrdSelect placeholder={tCommon('filterSelectAllPlaceholder')}*/}
            {/*                       datasource={districtOptions}*/}
            {/*                       onChange={setDistrictState}*/}
            {/*                       allowClear*/}
            {/*            />*/}
            {/*        </Form.Item>*/}
            {/*    </FloatLabel>*/}
            {/*</ColSpanResponsive>*/}
            <ColSpanResponsive span={4}>
                <FloatLabel label={t('Commune')}>
                    <Form.Item name={'communeCode'}>
                        <OrdSelect placeholder={tCommon('filterSelectAllPlaceholder')}
                                   datasource={communeOptions}
                                   onChange={setCommuneState}
                                   allowClear
                        />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={10}>
                <FloatLabel label={t('searchText')}>
                    <Form.Item name='filter'>
                        <Input placeholder={t("filterSearch")}
                               allowClear
                               autoFocus/>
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
            <Form.Item noStyle name='extendResetTick' hidden={true}>
                <Input/>
            </Form.Item>
        </>
    )
})
