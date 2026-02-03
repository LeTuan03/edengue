import React from "react";
import { Form, FormInstance, Input, Row, Select } from "antd";
import { useTranslation } from "react-i18next";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import ValidateUtils from "@ord-core/utils/validate.utils";
import OrdInputRegexText from "@ord-components/forms/OrdInputRegexText";
import RegexUtil from "@ord-core/utils/regex.util";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import { useSelectHamlet } from "@ord-components/forms/select/selectDataSource/useSelectHamlet";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import utils from "@ord-core/utils/utils";

interface VerifyOutbreakInfoFormProps {
    readOnly?: boolean;
    form: FormInstance
}

export const VerifyOutbreakInfoForm: React.FC<VerifyOutbreakInfoFormProps> = (props: VerifyOutbreakInfoFormProps) => {
    const { t } = useTranslation("outbreak");
    const firstFocusRef = useAutoFocus();
    const { t: tEnum } = useTranslation('enum');
    const { readOnly, form, } = props;

    const provinceSelect = useSelectProvince('');
    const setProvinceState = (code: string, value: any) => {
        utils.setProvinceState(code, value, form);
    }
    // const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    // const setDistrictState = (code: string, value: any) => {
    //     utils.setDistrictState(code, value, form);
    // }
    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        utils.setCommuneState(code, value, form);
    }
    const hamletOptions = useSelectHamlet(Form.useWatch("communeCode", form));
    const setHamletState = (code: string, value: any) => {
        utils.setHamletState(code, value, form);
    }
    const disableDate = (current: any) => {
        return utils.disableDate(current);
    }

    return (
        <Row gutter={16}>
            <ColSpanResponsive span={12}>
                <FloatLabel label={t("code")}>
                    <Form.Item name="code" >
                        <Input disabled />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>

            <ColSpanResponsive span={12}>
                <FloatLabel required label={t("verificationDate")}>
                    <Form.Item name="verificationDate" rules={[ValidateUtils.required]}>
                        <OrdDateInput disabled={readOnly} disabledDate={(current) => disableDate(current)} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>

            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('Province')}>
                    <Form.Item name={'provinceCode'} rules={[ValidateUtils.required]}>
                        <OrdSelect allowClear={true} onChange={setProvinceState}
                            disabled={readOnly}
                            datasource={provinceSelect} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            {/*<ColSpanResponsive span={12}>*/}
            {/*    <FloatLabel required label={t('District')}>*/}
            {/*        <Form.Item name={'districtCode'} rules={[ValidateUtils.required]}>*/}
            {/*            <OrdSelect*/}
            {/*                datasource={districtOptions}*/}
            {/*                onChange={setDistrictState}*/}
            {/*                disabled={readOnly}*/}
            {/*                allowClear*/}
            {/*            />*/}
            {/*        </Form.Item>*/}
            {/*    </FloatLabel>*/}
            {/*</ColSpanResponsive>*/}
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('Commune')}>
                    <Form.Item name={'communeCode'} rules={[ValidateUtils.required]}>
                        <OrdSelect
                            datasource={communeOptions}
                            onChange={setCommuneState}
                            disabled={readOnly}
                            allowClear
                        />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('Hamlet')}>
                    <Form.Item name={'hamletCode'} rules={[ValidateUtils.required]}>
                        <OrdSelect
                            datasource={hamletOptions}
                            onChange={setHamletState}
                            disabled={readOnly}
                            allowClear
                        />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>

            <ColSpanResponsive span={24}>
                <FloatLabel required label={t("fullNameVerify")}>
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

            <Form.Item name={'provinceId'} hidden></Form.Item>
            {/*<Form.Item name={'districtId'} hidden></Form.Item>*/}
            <Form.Item name={'communeId'} hidden></Form.Item>
            <Form.Item name={'hamletId'} hidden></Form.Item>
            <Form.Item name={'provinceName'} hidden></Form.Item>
            {/*<Form.Item name={'districtName'} hidden></Form.Item>*/}
            <Form.Item name={'communeName'} hidden></Form.Item>
            <Form.Item name={'hamletName'} hidden></Form.Item>

            {/* <ColSpanResponsive span={24}>
                <FloatLabel required label={t("statusVerify")}>
                    <Form.Item
                        name="statusVerify"
                        rules={[ValidateUtils.required]}
                    >
                        <Select disabled={readOnly} allowClear>
                            <Select.Option value="UN_VERIFIED">
                                {tEnum("ComboEnum.StatusVerifyOutbreakEnum.UN_VERIFIED") }
                            </Select.Option>
                            <Select.Option value="VERIFIED">
                                {tEnum("ComboEnum.StatusVerifyOutbreakEnum.VERIFIED") }
                            </Select.Option>
                        </Select>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive> */}

        </Row>
    );
};

export default VerifyOutbreakInfoForm;
