import React from "react";
import { Col, Form, FormInstance, Input, Row, Select } from "antd";
import { useTranslation } from "react-i18next";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import ValidateUtils from "@ord-core/utils/validate.utils";
import OrdInputRegexText from "@ord-components/forms/OrdInputRegexText";
import RegexUtil from "@ord-core/utils/regex.util";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import utils from "@ord-core/utils/utils";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import { useSelectHamlet } from "@ord-components/forms/select/selectDataSource/useSelectHamlet";

interface VerifyEangueCaseFormProps {
    readOnly?: boolean;
    form: FormInstance;
}

export const VerifyEangueCaseForm: React.FC<VerifyEangueCaseFormProps> = (props: VerifyEangueCaseFormProps) => {
    const { t } = useTranslation("detail-case");
    const firstFocusRef = useAutoFocus();
    const { t: tEnum } = useTranslation('enum');
    const { readOnly, form, } = props;
    
    const disableDate = (current: any) => {
        return utils.disableDate(current);
    }

    const setPermanentProvinceState = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                permanentAddress: {
                    provinceId: data.id,
                    provinceName: data?.fullName,
                    provinceCode: data?.code,
                    // districtId: null,
                    // districtCode: null,
                    // districtName: null,
                    communeId: null,
                    communeCode: null,
                    communeName: null,
                    hamletId: null,
                    hamletCode: null,
                    hamletName: null,
                }
            });
        } else {
            form.setFieldsValue({
                permanentAddress: {
                    provinceId: null,
                    provinceName: null,
                    provinceCode: null,
                    // districtId: null,
                    // districtCode: null,
                    // districtName: null,
                    communeId: null,
                    communeCode: null,
                    communeName: null,
                    hamletId: null,
                    hamletCode: null,
                    hamletName: null,
                }
            });
        }
    }
    // const permanentAddressDistrictOptions = useSelectDistrict(Form.useWatch(["permanentAddress", "provinceCode"], form));
    // const setPermanentDistrictState = (code: string, value: any) => {
    //     let data = JSON.parse(JSON.stringify(value?.data ?? {}));
    //     if (data) {
    //         form.setFieldsValue({
    //             permanentAddress: {
    //                 // districtId: data.id,
    //                 // districtName: data?.fullName,
    //                 // districtCode: data?.code,
    //                 communeId: null,
    //                 communeCode: null,
    //                 communeName: null,
    //                 hamletId: null,
    //                 hamletCode: null,
    //                 hamletName: null,
    //             }
    //         });
    //     } else {
    //         form.setFieldsValue({
    //             permanentAddress: {
    //                 // districtId: null,
    //                 // districtName: null,
    //                 // districtCode: null,
    //                 communeId: null,
    //                 communeCode: null,
    //                 communeName: null,
    //                 hamletId: null,
    //                 hamletCode: null,
    //                 hamletName: null,
    //             }
    //         });
    //     }
    // }
    const permanentAddressCommuneOptions = useSelectWard(Form.useWatch(["permanentAddress", "provinceCode"], form));
    const setPermanentCommuneState = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                permanentAddress: {
                    communeId: data.id,
                    communeName: data?.fullName,
                    communeCode: data?.code,
                    hamletId: null,
                    hamletCode: null,
                    hamletName: null,
                }
            });
        } else {
            form.setFieldsValue({
                permanentAddress: {
                    communeId: null,
                    communeCode: null,
                    communeName: null,
                    hamletId: null,
                    hamletCode: null,
                    hamletName: null,
                }
            });
        }
    }

    const permanentAddressHamletOptions = useSelectHamlet(Form.useWatch(["permanentAddress", "communeCode"], form));
    const setPermanentHamletState = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                permanentAddress: {
                    hamletId: data.id,
                    hamletName: data?.fullName,
                    hamletCode: data?.code
                }
            });
        } else {
            form.setFieldsValue({
                permanentAddress: {
                    hamletId: null,
                    hamletCode: null,
                    hamletName: null
                }
            });
        }
    }

    return (
        <Row gutter={16}>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t("fullNameCase")}>
                    <Form.Item
                        name="fullName"
                        rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}
                    >
                        <Input allowClear disabled={readOnly} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
           
            <ColSpanResponsive span={12}>
                <FloatLabel required={true} label={t('houseNumber')}>
                    <Form.Item name={['permanentAddress', 'houseNumber']}
                        rules={[ValidateUtils.maxLength(255), ValidateUtils.required]}>
                        <Input allowClear />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required={true} label={t('Province')}>
                    <Form.Item name={['permanentAddress', 'provinceCode']}
                        rules={[ValidateUtils.required]}>
                        <OrdSelect allowClear={true} onChange={setPermanentProvinceState}
                            datasource={useSelectProvince('')} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            {/*<ColSpanResponsive span={12}>*/}
            {/*    <FloatLabel required={true} label={t('District')}>*/}
            {/*        <Form.Item name={['permanentAddress', 'districtCode']}*/}
            {/*            rules={[ValidateUtils.required]}>*/}
            {/*            <OrdSelect*/}
            {/*                datasource={permanentAddressDistrictOptions}*/}
            {/*                onChange={setPermanentDistrictState}*/}
            {/*                allowClear*/}
            {/*            />*/}
            {/*        </Form.Item>*/}
            {/*    </FloatLabel>*/}
            {/*</ColSpanResponsive>*/}
            <ColSpanResponsive span={12}>
                <FloatLabel required={true} label={t('Commune')}>
                    <Form.Item name={['permanentAddress', 'communeCode']}
                        rules={[ValidateUtils.required]}>
                        <OrdSelect
                            datasource={permanentAddressCommuneOptions}
                            onChange={setPermanentCommuneState}
                            allowClear
                        />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel label={t('Hamlet')} required={true}>
                    <Form.Item name={['permanentAddress', 'hamletCode']} rules={[ValidateUtils.required]}>
                        <OrdSelect
                            datasource={permanentAddressHamletOptions}
                            onChange={setPermanentHamletState}
                            allowClear
                        />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
             <ColSpanResponsive span={12}>
                <FloatLabel label={t("diseaseStartDate")}>
                    <Form.Item name="diseaseStartDate" >
                        <OrdDateInput disabled={readOnly} disabledDate={(current) => disableDate(current)} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <Col span={12}></Col>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t("fullNameVerifyCase")}>
                    <Form.Item
                        name="fullNameVerify"
                        rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}
                    >
                        <Input allowClear disabled={readOnly} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>

            <ColSpanResponsive span={12}>
                <FloatLabel label={t("positionVerify")}>
                    <Form.Item
                        name="positionVerify"
                        rules={[ValidateUtils.maxLength(255)]}
                    >
                        <Input allowClear disabled={readOnly} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>

            <ColSpanResponsive span={12}>
                <FloatLabel label={t("workUnitVerify")}>
                    <Form.Item
                        name="workUnitVerify"
                        rules={[ValidateUtils.maxLength(255)]}
                    >
                        <Input allowClear disabled={readOnly} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>

            <ColSpanResponsive span={12}>
                <FloatLabel required label={t("phoneNumberVerify")}>
                    <Form.Item
                        name="phoneNumberVerify"
                        rules={[ValidateUtils.required, ValidateUtils.maxLength(11), ValidateUtils.phoneNumberVietNam]}
                    >
                        <OrdInputRegexText
                            regex={RegexUtil.NumberOnly}
                            allowClear
                            firstFocusRef={firstFocusRef}
                            disabled={readOnly}
                        />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>

            <ColSpanResponsive span={12}>
                <FloatLabel label={t("emailVerify")}>
                    <Form.Item
                        name="emailVerify"
                        rules={[ValidateUtils.email]}
                    >
                        <Input allowClear disabled={readOnly} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t("resultVerify")}>
                    <Form.Item
                        name="resultVerify"
                        rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}
                    >
                        <Input allowClear disabled={readOnly} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <Form.Item name={['permanentAddress', 'provinceId']} hidden></Form.Item>
            {/*<Form.Item name={['permanentAddress', 'districtId']} hidden></Form.Item>*/}
            <Form.Item name={['permanentAddress', 'communeId']} hidden></Form.Item>
            <Form.Item name={['permanentAddress', 'hamletId']} hidden></Form.Item>
            <Form.Item name={['permanentAddress', 'provinceName']} hidden></Form.Item>
            {/*<Form.Item name={['permanentAddress', 'districtName']} hidden></Form.Item>*/}
            <Form.Item name={['permanentAddress', 'communeName']} hidden></Form.Item>
            <Form.Item name={['permanentAddress', 'hamletName']} hidden></Form.Item>

        </Row>
    );
};

export default VerifyEangueCaseForm;
