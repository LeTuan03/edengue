import { Button, Form, Input, Row, Space, Tooltip } from "antd";
import {useWatch} from "antd/es/form/Form";
import { useTranslation } from "react-i18next";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import React, { useEffect, useRef, useState } from "react";
import validateUtils from "@ord-core/utils/validate.utils";
import Utils from "@ord-core/utils/utils";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useStore } from "@ord-store/index";
import { UserTypeEnum } from "@api/my-shop/index.defs";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { UseSelectYear } from "@ord-components/forms/select/selectDataSource/useSelectYear";
import { useSelectTypeReport } from "@ord-components/forms/select/selectDataSource/useSelectTypeReport";
import { UseSelectMonth } from "@ord-components/forms/select/selectDataSource/useSelectMonth";
import { UseSelectWeek } from "@ord-components/forms/select/selectDataSource/useSelectWeek";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";

export const EpidemicMonitoringImportTestSampleFilter: React.FC = () => {
    const form = Form.useFormInstance();
    const { t } = useTranslation(["aggregate_case"]);
    const typeReport = useWatch('typeReport', form);
    const yearSelects = UseSelectYear();
    const typeReportSelects = useSelectTypeReport();
    const monthSelects = UseSelectMonth(Form.useWatch("year", form));
    const weekSelects = UseSelectWeek(Form.useWatch("year", form));

    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
    }

    const provinceSelect = useSelectProvince('');
    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
    }

    /*const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    const setDistrictState = (code: string, value: any) => {
        Utils.setDistrictState(code, value, form);
    }*/

    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);

    const { sessionStore } = useStore();
    const user = sessionStore.appSession.user;
    useEffect(() => {
        switch (user?.userType) {
            case UserTypeEnum.COMMUNE: {
                setDisableProvince(true);
                setDisableCommune(true);

                form.setFieldsValue({
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,
                    communeId: user?.communeId,
                    communeCode: user?.communeCode
            });
                break;
            }
           /* case UserTypeEnum.DISTRICT: {
                setDisableProvince(true);
                setDisableDistrict(true);

                form.setFieldsValue({
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,/!*
                    districtId: user?.districtId,
                    districtCode: user?.districtCode*!/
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
        form.setFieldsValue({
            year: new Date().getFullYear(),
            typeReport: 'MONTH',
            month: (new Date().getMonth() + 1),
        });
    }, []);
    const onChange = (() => {
        form.setFieldsValue({
            month: null,
            week: null
        })
    })
    return (
        <Row gutter={[16, 16]} className="mb-5">
             <ColSpanResponsive span={8}>
                    <FloatLabel label={t('year')} required>
                        <Form.Item name='year' rules={[validateUtils.required]}>
                            <OrdSelect datasource={yearSelects}></OrdSelect>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                <ColSpanResponsive span={8}>
                    <FloatLabel label={t('typeReport')} required>
                        <Form.Item name='typeReport' rules={[validateUtils.required]}>
                            <OrdSelect datasource={typeReportSelects} onChange={onChange}
                            ></OrdSelect>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                {typeReport == 'MONTH' ?
                    <ColSpanResponsive span={8}>
                        <FloatLabel label={t('month')} required>
                            <Form.Item name='month' rules={[validateUtils.required]}>
                                <OrdSelect datasource={monthSelects}></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    : <ColSpanResponsive span={8}>
                        <FloatLabel label={t('week')} required>
                            <Form.Item name='week' rules={[validateUtils.required]}>
                                <OrdSelect datasource={weekSelects}></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                }
            <ColSpanResponsive span={8}>
                <FloatLabel label={t('Province')} required={true}>
                    <Form.Item name={'provinceCode'} rules={[validateUtils.required]}>
                        <OrdSelect allowClear={true} onChange={setProvinceState}
                            disabled={disableProvince}
                            datasource={provinceSelect} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={8}>
                <FloatLabel label={t('Commune')} required={true}>
                    <Form.Item name={'communeCode'} rules={[validateUtils.required]}>
                        <OrdSelect
                            datasource={communeOptions}
                            onChange={setCommuneState}
                            disabled={disableCommune}
                            allowClear
                        />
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
        </Row>
    )
}
