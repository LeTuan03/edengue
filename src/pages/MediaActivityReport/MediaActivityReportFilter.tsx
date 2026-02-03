import {Button, Col, Form, Input, Space, Tooltip} from "antd";
import {useTranslation} from "react-i18next";
import {useSelectProvince} from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import {useSelectDistrict} from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import React, {useRef, useState} from "react";
import Utils from "@ord-core/utils/utils";
import {IconlyLight} from "@ord-components/icon/IconlyLight";
import {debounce} from "lodash";
import {ISearchProp} from "@ord-components/forms/search/ISearchProp";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import {
    useSelectMediaActivityReportType
} from "@ord-components/forms/select/selectDataSource/useSelectMediaActivityReportType";
import {
    useSelectMediaActivityReportMode
} from "@ord-components/forms/select/selectDataSource/useSelectMediaActivityReportMode";

interface SearchMediaActivityReportProp extends ISearchProp {
    onReset?: () => void;
}

export const MediaActivityReportFilter: React.FC<SearchMediaActivityReportProp> = (props: SearchMediaActivityReportProp) => {
    const form = Form.useFormInstance();
    const {t} = useTranslation('media-activity-report');
    const provinceSelect = useSelectProvince('');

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

    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
    }

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);
    useUserMapConfig({form, setDisableRegion, setDisableProvince, setDisableDistrict, setDisableCommune});

    return (
        <>
            <ColSpanResponsive span={4}>
                <FloatLabel label={t('Province')}>
                    <Form.Item name={'provinceCode'}>
                        <OrdSelect allowClear={true} onChange={setProvinceState}
                                   disabled={disableProvince}
                                   datasource={provinceSelect}/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            {/*<ColSpanResponsive span={4}>*/}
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
            <ColSpanResponsive span={4}>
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
            <ColSpanResponsive span={3}>
                <FloatLabel label={t('type')}>
                    <Form.Item name='type'>
                        <OrdSelect datasource={useSelectMediaActivityReportType()} allowClear/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={3}>
                <FloatLabel label={t('mode')}>
                    <Form.Item name='mode'>
                        <OrdSelect datasource={useSelectMediaActivityReportMode()} allowClear/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={4}>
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
