import { useTranslation } from "react-i18next";
import { useStore } from "@ord-store/index";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Form, Input, Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import { useSelectMediaActivityReportType } from "@ord-components/forms/select/selectDataSource/useSelectMediaActivityReportType";
import { useSelectMediaActivityReportMode } from "@ord-components/forms/select/selectDataSource/useSelectMediaActivityReportMode";
import { useEffect, useState } from "react";
import Utils from "@ord-core/utils/utils";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";

export const MediaActivityReportCreateOrUpdateForm = () => {
    const { t } = useTranslation('media-activity-report');
    const firstFocusRef = useAutoFocus();
    const form = Form.useFormInstance();
    const provinceSelect = useSelectProvince('');
    const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const { mediaActivityReportStore: mainStore, sessionStore } = useStore();
    const user = sessionStore.appSession.user;
    const { mode } = mainStore.createOrUpdateModal;

    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
    }

    const setDistrictState = (code: string, value: any) => {
        Utils.setDistrictState(code, value, form);
    }

    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
    }

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);
    useUserMapConfig({ form, setDisableRegion, setDisableProvince, setDisableDistrict, setDisableCommune });

    return (<div>
        <Row gutter={16}>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('activityDate')}>
                    <Form.Item name={'activityDate'} rules={[ValidateUtils.required]}>
                        {/* <OrdDateInput disabledDate={(current) => disableDate(current)} /> */}
                        <OrdDateInput />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('Province')}>
                    <Form.Item name={'provinceCode'} rules={[ValidateUtils.required]}>
                         <OrdSelect allowClear={true} onChange={setProvinceState}
                                                               disabled={disableProvince || mode != "addNew"}
                                                               datasource={provinceSelect}/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            {/* <ColSpanResponsive span={12}>
                <FloatLabel required label={t('District')}>
                    <Form.Item name={'districtCode'} rules={[ValidateUtils.required]}>
                         <OrdSelect
                                                        datasource={districtOptions}
                                                        onChange={setDistrictState}
                                                        disabled={disableDistrict || mode != "addNew"}
                                                        allowClear
                                                    />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive> */}
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('Commune')}>
                    <Form.Item name={'communeCode'} rules={[ValidateUtils.required]}>
                        <OrdSelect
                                                        datasource={communeOptions}
                                                        disabled={disableCommune || mode != "addNew"}
                                                        onChange={setCommuneState}
                                                        allowClear
                                                    />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('type')}>
                    <Form.Item name={'type'} rules={[ValidateUtils.required]}>
                        <OrdSelect datasource={useSelectMediaActivityReportType()} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('mode')}>
                    <Form.Item name={'mode'} rules={[ValidateUtils.required]}>
                        <OrdSelect datasource={useSelectMediaActivityReportMode()} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel label={t('notes')}>
                    <Form.Item name={'notes'} >
                        <Input maxLength={255} allowClear />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <Form.Item name={'communeId'} hidden>
            </Form.Item>
            <Form.Item name={'communeName'} hidden>
            </Form.Item>
            <Form.Item name={'districtId'} hidden>
            </Form.Item>
            <Form.Item name={'provinceId'} hidden>
            </Form.Item>
            <Form.Item name={'districtName'} hidden>
            </Form.Item>
            <Form.Item name={'provinceName'} hidden>
            </Form.Item>
        </Row>
    </div>)
}
