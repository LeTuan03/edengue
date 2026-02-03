import React, {useEffect, useState} from "react";
import {SearchFilterText} from "@ord-components/forms/search/SearchFilterText";
import {Form, Input} from "antd";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import {useTranslation} from "react-i18next";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import {useSelectProvince} from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import OrdDateRangeInput from "@ord-components/forms/OrdDateRangeInput";
import {useSelectDistrict} from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";
import Utils from "@ord-core/utils/utils";
import {UseSelectStatusOutbreak} from "@ord-components/forms/select/selectDataSource/useSelectStatusOutbreak";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";

export const OutbreakFilter = (props: {
    placeHolder?: string;
}) => {
    const form = Form.useFormInstance();
    const isShowAdvanceSearch_w = Form.useWatch('isShowAdvanceSearch', form);
    const {t: tCommon} = useTranslation("common")
    const {t} = useTranslation('outbreak');

    const provinceSelect = useSelectProvince('');
    const statusOutbreakSelect = UseSelectStatusOutbreak();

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
            <SearchFilterText span={24} placeHolder={props.placeHolder} hasAdvanceSearchBtn={true}/>
            {
                isShowAdvanceSearch_w &&
                <>
                    <ColSpanResponsive span={4}>
                        <FloatLabel label={t('Province')}>
                            <Form.Item name={'provinceCode'}>
                                <OrdSelect placeholder={tCommon('filterSelectAllPlaceholder')} allowClear={true}
                                           onChange={setProvinceState}
                                           disabled={disableProvince}
                                           datasource={provinceSelect}/>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    {/*<ColSpanResponsive span={4}>*/}
                    {/*    <FloatLabel label={t('District')}>*/}
                    {/*        <Form.Item name={'districtCode'}>*/}
                    {/*            <OrdSelect placeholder={tCommon('filterSelectAllPlaceholder')}*/}
                    {/*                       datasource={districtOptions}*/}
                    {/*                       onChange={setDistrictState}*/}
                    {/*                       disabled={disableDistrict}*/}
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
                                           disabled={disableCommune}
                                           onChange={setCommuneState}
                                           allowClear
                                />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={8}>
                        <FloatLabel label={t('startDateInfomation')}>
                            <Form.Item name={'rangeDate'}>
                                <OrdDateRangeInput></OrdDateRangeInput>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={4}>
                        <FloatLabel label={t('handleStatus')}>
                            <Form.Item name='status'>
                                <OrdSelect placeholder={tCommon('filterSelectAllPlaceholder')} allowClear={true}
                                           datasource={statusOutbreakSelect}></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={8}>
                        <FloatLabel label={t('startDateHandle')}>
                            <Form.Item name={'rangeDateHandle'}>
                                <OrdDateRangeInput></OrdDateRangeInput>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                </>
            }

            <Form.Item name={'provinceId'} hidden>
                <Input/>
            </Form.Item>
            {/*<Form.Item name={'districtId'} hidden>*/}
            {/*    <Input/>*/}
            {/*</Form.Item>*/}
            <Form.Item name={'communeId'} hidden>
                <Input/>
            </Form.Item>
        </>
    )
}
