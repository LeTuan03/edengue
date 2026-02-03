import {Button, Form, Input, Row, Space, Tooltip} from "antd";
import {useTranslation} from "react-i18next";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import React, {useEffect, useRef, useState} from "react";
import validateUtils from "@ord-core/utils/validate.utils";
import Utils from "@ord-core/utils/utils";
import {useSelectDistrict} from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";
import {useStore} from "@ord-store/index";
import {UserTypeEnum} from "@api/my-shop/index.defs";
import {useSelectProvince} from "@ord-components/forms/select/selectDataSource/useSelectProvince";

export const EpidemicMonitoringImportVectorFilter: React.FC = () => {
    const form = Form.useFormInstance();
    const {t} = useTranslation(["aggregate_case"]);

    const provinceSelect = useSelectProvince('');
    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
    }

    /*onst districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    const setDistrictState = (code: string, value: any) => {
        Utils.setDistrictState(code, value, form);
    }*/

    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
    }

    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);

    const {sessionStore} = useStore();
    useEffect(() => {
        const user = sessionStore.appSession.user;
        switch (user?.userType) {
            case UserTypeEnum.COMMUNE: {
                setDisableProvince(true);
                //setDisableDistrict(true);
                setDisableCommune(true);

                form.setFieldsValue({

                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,
            /*        districtId: user?.districtId,
                    districtCode: user?.districtCode,*/
                    communeId: user?.communeId,
                    communeCode: user?.communeCode
                });
                break;
            }
            /*case UserTypeEnum.DISTRICT: {
                setDisableProvince(true);
                setDisableDistrict(true);

                form.setFieldsValue({
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,
                    districtId: user?.districtId,
                    districtCode: user?.districtCode
                });
                break;
            }*/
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
        <>
            <Row gutter={[16, 16]} className="mb-5">
                <ColSpanResponsive span={8}>
                    <FloatLabel label={t('Province')} required={true}>
                        <Form.Item name={'provinceCode'} rules={[validateUtils.required]}>
                            <OrdSelect allowClear={true} onChange={setProvinceState}
                                       disabled={disableProvince}
                                       datasource={provinceSelect}/>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                {/*<ColSpanResponsive span={8}>
                    <FloatLabel label={t('District')} required={true}>
                        <Form.Item name={'districtCode'} rules={[validateUtils.required]}>
                            <OrdSelect
                                datasource={districtOptions}
                                onChange={setDistrictState}
                                disabled={disableDistrict}
                                allowClear
                            />
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>*/}
                <ColSpanResponsive span={8}>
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
        </>
    )
}
