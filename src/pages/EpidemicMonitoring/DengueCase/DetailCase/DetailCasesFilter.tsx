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
import {DictionaryTypeEnum} from "@api/my-shop/index.defs";
import {useSelectGender} from "@ord-components/forms/select/selectDataSource/useSelectGender";
import {useSelectHamlet} from "@ord-components/forms/select/selectDataSource/useSelectHamlet";
import {
    userSelectSystemDictionaryByType
} from "@ord-components/forms/select/selectDataSource/userSystemDictionaryByType";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import {useSelectRegion} from "@ord-components/forms/select/selectDataSource/useSelectRegion";

export const DetailCasesFilter = (props: {
    placeHolder?: string;
}) => {
    const form = Form.useFormInstance();
    const isShowAdvanceSearch_w = Form.useWatch('isShowAdvanceSearch', form);
    const {t: tCommon} = useTranslation("common")
    const {t} = useTranslation(["detail-case"]);

    const genderSelect = useSelectGender();

    const regionOptions = useSelectRegion();
    const setRegionState = (code: string, value: any) => {
        Utils.setRegionState(code, value, form);
    }

    const provinceSelect = useSelectProvince(Form.useWatch("regionCode", form));
    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
    }

    /** CN_54 - CN_55 */
    // const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    // const setDistrictState = (code: string, value: any) => {
    //     Utils.setDistrictState(code, value, form);
    // }

    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
    }

    const hamletOptions = useSelectHamlet(Form.useWatch("communeCode", form));
    const setHamletState = (code: string, value: any) => {
        Utils.setHamletState(code, value, form);
    }

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);

    const hospitalAdmissionDiagnosisOptions = userSelectSystemDictionaryByType(DictionaryTypeEnum.HOSPITAL_ADMISSION_DIAGNOSIS);
    const hospitalDischargeDiagnosisOptions = userSelectSystemDictionaryByType(DictionaryTypeEnum.HOSPITAL_DISCHARGE_DIAGNOSIS);

    useUserMapConfig({form, setDisableRegion, setDisableProvince, setDisableDistrict, setDisableCommune});
    return (
        <>
            <SearchFilterText span={24} placeHolder={props.placeHolder} hasAdvanceSearchBtn={true}/>
            {
                isShowAdvanceSearch_w &&
                <>
                    <ColSpanResponsive span={5}>
                        <FloatLabel label={t('fullName')}>
                            <Form.Item name='fullName'>
                                <Input placeholder={t('fullNamePlacehold')}/>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={4}>
                        <FloatLabel label={t('gender')}>
                            <Form.Item name='gender'>
                                <OrdSelect
                                    datasource={genderSelect}
                                    allowClear
                                    placeholder={tCommon('filterSelectAllPlaceholder')}
                                />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={5}>
                        <FloatLabel label={t('idCardNumber')}>
                            <Form.Item name='idCardNumber'>
                                <Input placeholder={tCommon('filterCCCD')}/>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={5}>
                        <FloatLabel label={t('hospitalAdmissionDiagnosis')}>
                            <Form.Item name='hospitalAdmissionDiagnosis'>
                                <OrdSelect allowClear={true} datasource={hospitalAdmissionDiagnosisOptions}
                                           placeholder={tCommon('filterSelectAllPlaceholder')}
                                ></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={5}>
                        <FloatLabel label={t('hospitalDischargeDiagnosis')}>
                            <Form.Item name='hospitalDischargeDiagnosis'>
                                <OrdSelect placeholder={tCommon('filterSelectAllPlaceholder')} allowClear={true}
                                           datasource={hospitalDischargeDiagnosisOptions}></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    {/*CN 54- CN-55*/}
                    {/*<ColSpanResponsive span={4}>*/}
                    {/*    <FloatLabel label={t('Region')}>*/}
                    {/*        <Form.Item name={'regionCode'}>*/}
                    {/*            <OrdSelect allowClear={true} onChange={setRegionState}*/}
                    {/*                       disabled={disableRegion}*/}
                    {/*                       datasource={regionOptions}/>*/}
                    {/*        </Form.Item>*/}
                    {/*    </FloatLabel>*/}
                    {/*</ColSpanResponsive>*/}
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
                    <ColSpanResponsive span={4}>
                        <FloatLabel label={t('Hamlet')}>
                            <Form.Item name={'hamletCode'}>
                                <OrdSelect placeholder={tCommon('filterSelectAllPlaceholder')}
                                           datasource={hamletOptions}
                                           onChange={setHamletState}
                                           allowClear
                                />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={6}>
                        <FloatLabel label={t('startDate')}>
                            <Form.Item name={'rangeDate'}>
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
            <Form.Item name={'hamletId'} hidden>
                <Input/>
            </Form.Item>
        </>
    )
}
