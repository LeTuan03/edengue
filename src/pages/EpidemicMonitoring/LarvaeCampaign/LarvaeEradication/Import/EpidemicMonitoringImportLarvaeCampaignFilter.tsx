import { Button, Form, Input, Row, Space, Tooltip } from "antd";
import { useTranslation } from "react-i18next";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import React, { useEffect, useRef, useState } from "react";
import validateUtils from "@ord-core/utils/validate.utils";
import DateUtil from "@ord-core/utils/date.util";
import Utils from "@ord-core/utils/utils";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import { useStore } from "@ord-store/index";
import { UserTypeEnum } from "@api/my-shop/index.defs";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import dayjs from "dayjs";
import { useSelectLarvaeCampaignType } from "@ord-components/forms/select/selectDataSource/useSelectLarvaeCampaignType";

export const EpidemicMonitoringImportLarvaeCampaignFilter: React.FC = () => {
    const form = Form.useFormInstance();
    const { t } = useTranslation(["report-larvae-vector"]);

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

    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);
    const endDate = Form.useWatch("endDate", form);
    const startDate = Form.useWatch("startDate", form);
    const disabledStartDate = (curr: any) => {
        return DateUtil.disableAfterOrSame(curr, endDate) || DateUtil.disableBefore(curr, dayjs(new Date())) || DateUtil.disableBefore(curr, dayjs(new Date(1900, 0, 1)));
    }

    const disabledEndDate = (curr: any) => {
        return DateUtil.disableBeforeOrSame(curr, startDate) || DateUtil.disableBefore(curr, dayjs(new Date())) || DateUtil.disableBefore(curr, dayjs(new Date(1900, 0, 1)));
    }
    const { sessionStore } = useStore();
    useEffect(() => {
        const user = sessionStore.appSession.user;
        switch (user?.userType) {
            case UserTypeEnum.COMMUNE: {
                setDisableProvince(true);
                setDisableDistrict(true);
                setDisableCommune(true);

                form.setFieldsValue({
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,
                    districtId: user?.districtId,
                    districtCode: user?.districtCode,
                    communeId: user?.communeId,
                    communeCode: user?.communeCode
                });
                break;
            }
            case UserTypeEnum.DISTRICT: {
                setDisableProvince(true);
                setDisableDistrict(true);

                form.setFieldsValue({
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,
                    districtId: user?.districtId,
                    districtCode: user?.districtCode
                });
                break;
            }
            case UserTypeEnum.PROVINCE: {
                setDisableProvince(true);
                form.setFieldsValue({
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode
                });
                break;
            }
        }
    }, []);
    return (
        <Row gutter={[16, 16]} className="mb-5">
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('campaignName')} required>
                    <Form.Item name='name' rules={[validateUtils.required, validateUtils.maxLength(255)]}>
                        <Input placeholder={t('campaignName')} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('startDate')} required>
                    <Form.Item name='startDate' rules={[validateUtils.required]}>
                        <OrdDateInput disabledDate={(current) => disabledStartDate(current)} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>

            <ColSpanResponsive span={6}>
                <FloatLabel label={t('endDate')} required>
                    <Form.Item name='endDate' rules={[validateUtils.required]}>
                        <OrdDateInput disabledDate={(current) => disabledEndDate(current)} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('campaignType')}>
                    <Form.Item name={'campaignType'}>
                        <OrdSelect
                            datasource={useSelectLarvaeCampaignType()}
                            allowClear
                        />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('Province')} required={true}>
                    <Form.Item name={'provinceCode'} rules={[validateUtils.required]}>
                        <OrdSelect allowClear={true} onChange={setProvinceState}
                            disabled={disableProvince}
                            datasource={provinceSelect} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            {/*<ColSpanResponsive span={6}>*/}
            {/*    <FloatLabel label={t('District')} required={true}>*/}
            {/*        <Form.Item name={'districtCode'} rules={[validateUtils.required]}>*/}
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
                <FloatLabel label={t('Commune')} required={true}>
                    <Form.Item name={'communeCode'} rules={[validateUtils.required]}>
                        <OrdSelect
                            datasource={communeOptions}
                            disabled={disableCommune}
                            onChange={setCommuneState}
                            allowClear
                        />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
        </Row>
    )
}
