import { useTranslation } from "react-i18next";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Col, Form, Input, Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OpenLayersMap from "@ord-components/map/map";
import { CommuneDto, DistrictDto, ProvinceDto } from "@api/my-shop/index.defs";
import { Coordinate } from "recharts/types/util/types";
import utils from "@ord-core/utils/utils";
import { fromLonLat } from "ol/proj";
import { useEffect, useState } from "react";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import { useStore } from "@ord-store/index";
import Utils from "@ord-core/utils/utils";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import { ImageUpload } from "@ord-components/image/imageUpload";
import { ImageDetail } from "./ImgeDetail";

export const LareaCreateOrUpdateForm = () => {
    const { t } = useTranslation('larvae-report');
    const firstFocusRef = useAutoFocus();
    const form = Form.useFormInstance();
    const provinceSelect = useSelectProvince('');
    // const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const { larvaeReportStore: mainStore, sessionStore } = useStore();
    const user = sessionStore.appSession.user;
    const { mode } = mainStore.createOrUpdateModal;

    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
    }

    // const setDistrictState = (code: string, value: any) => {
    //     Utils.setDistrictState(code, value, form);
    // }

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
            <Col span={24} className="flex-shrink-0">
                <Form.Item name="documentIds">
                    <ImageDetail />
                </Form.Item>
            </Col>

        </Row>
        <ColSpanResponsive span={24}>
            <FloatLabel required label={t('activityDate')}>
                <Form.Item name={'executionDate'} rules={[ValidateUtils.required]}>
                    {/* <OrdDateInput disabledDate={(current) => disableDate(current)} /> */}
                    <OrdDateInput />
                </Form.Item>
            </FloatLabel>
        </ColSpanResponsive>
        <ColSpanResponsive span={24}>
            <FloatLabel required label={t('provinceName')}>
                <Form.Item name={'provinceName'} rules={[ValidateUtils.required]}>
                    <OrdSelect allowClear={true} onChange={setProvinceState}
                        disabled={disableProvince || mode != "addNew"}
                        datasource={provinceSelect} />
                </Form.Item>
            </FloatLabel>
        </ColSpanResponsive>
        {/*<ColSpanResponsive span={24}>*/}
        {/*    <FloatLabel required label={t('district')}>*/}
        {/*        <Form.Item name={'districtName'} rules={[ValidateUtils.required]}>*/}
        {/*            <OrdSelect*/}
        {/*                datasource={districtOptions}*/}
        {/*                onChange={setDistrictState}*/}
        {/*                disabled={disableDistrict || mode != "addNew"}*/}
        {/*                allowClear*/}
        {/*            />*/}
        {/*        </Form.Item>*/}
        {/*    </FloatLabel>*/}
        {/*</ColSpanResponsive>*/}
        <ColSpanResponsive span={24}>
            <FloatLabel required label={t('commune')}>
                <Form.Item name={'communeName'} rules={[ValidateUtils.required]}>
                    <OrdSelect
                        datasource={communeOptions}
                        disabled={disableCommune || mode != "addNew"}
                        onChange={setCommuneState}
                        allowClear
                    />
                </Form.Item>
            </FloatLabel>
        </ColSpanResponsive>
        <ColSpanResponsive span={24}>
            <FloatLabel label={t('address')}>
                <Form.Item name={'address'} >
                    <Input maxLength={255} allowClear />
                </Form.Item>
            </FloatLabel>
        </ColSpanResponsive>

        {/* <ColSpanResponsive span={24}>
            <FloatLabel label={t('document')}>
                <Form.Item name={'documentIds'} >
                    <Input maxLength={255} allowClear />
                </Form.Item>
            </FloatLabel>
        </ColSpanResponsive> */}
        <Form.Item name="communeId" hidden>
            <Input />
        </Form.Item>
        <Form.Item name="communeName" hidden>
            <Input />
        </Form.Item>
        <Form.Item name="districtId" hidden>
            <Input />
        </Form.Item>
        <Form.Item name="provinceId" hidden>
            <Input />
        </Form.Item>
        <Form.Item name="districtName" hidden>
            <Input />
        </Form.Item>
        <Form.Item name="provinceName" hidden>
            <Input />
        </Form.Item>

    </div>)
}
