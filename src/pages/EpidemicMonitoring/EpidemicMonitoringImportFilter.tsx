import {Form, Row} from "antd";
import {useTranslation} from "react-i18next";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import React, {useEffect, useState} from "react";
import {useSelectTypeReport} from "@ord-components/forms/select/selectDataSource/useSelectTypeReport";
import {UseSelectYear} from "@ord-components/forms/select/selectDataSource/useSelectYear";
import {UseSelectMonth} from "@ord-components/forms/select/selectDataSource/useSelectMonth";
import {UseSelectWeek} from "@ord-components/forms/select/selectDataSource/useSelectWeek";
import {useWatch} from "antd/es/form/Form";
import {ISearchProp} from "@ord-components/forms/search/ISearchProp";
import validateUtils from "@ord-core/utils/validate.utils";
import Utils from "@ord-core/utils/utils";
import {useSelectDistrict} from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";
import {useSelectProvince} from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import {TypeReportEnum} from "@api/my-shop/index.defs";
import DateUtil from "@ord-core/utils/date.util";

interface SearchEpidemicMonitoringProp extends ISearchProp {
    onReset?: () => void;
    isRequired?: boolean;
}

export const EpidemicMonitoringImportFilter: React.FC<SearchEpidemicMonitoringProp> = (props: SearchEpidemicMonitoringProp) => {
    const form = Form.useFormInstance();
    const {t} = useTranslation(["aggregate_case"]);
    const typeReport = useWatch('typeReport', form);
    const yearSelects = UseSelectYear();
    const typeReportSelects = useSelectTypeReport();
    const monthSelects = UseSelectMonth(Form.useWatch("year", form));
    const weekSelects = UseSelectWeek(Form.useWatch("year", form));

    const provinceSelect = useSelectProvince(null);
    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
    }

    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
    }

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);

    useUserMapConfig({form, setDisableRegion, setDisableProvince, setDisableDistrict, setDisableCommune});
    useEffect(() => {
        form.setFieldsValue({
            year: new Date().getFullYear(),
            typeReport: 'MONTH',
            month: DateUtil.getCurrentMonth(),
            week: null
        });
    }, []);

    const onChange = (() => {
        if (form.getFieldValue("typeReport") === TypeReportEnum.MONTH) {
            form.setFieldsValue({
                month: DateUtil.getCurrentMonth(),
                week: null
            });
        } else {
            form.setFieldsValue({
                week: DateUtil.getWeekNumber(new Date()),
                month: null,
            });
        }
    })

    return (
        <>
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
                                       datasource={provinceSelect}/>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                {/*<ColSpanResponsive span={8}>*/}
                {/*    <FloatLabel label={t('District')} required={props.isRequired !== false}>*/}
                {/*        <Form.Item name={'districtCode'}*/}
                {/*                   rules={props.isRequired !== false ? [validateUtils.required] : []}>*/}
                {/*            <OrdSelect*/}
                {/*                datasource={districtOptions}*/}
                {/*                onChange={setDistrictState}*/}
                {/*                disabled={disableDistrict}*/}
                {/*                allowClear*/}
                {/*            />*/}
                {/*        </Form.Item>*/}
                {/*    </FloatLabel>*/}
                {/*</ColSpanResponsive>*/}
                <ColSpanResponsive span={8}>
                    <FloatLabel label={t('Commune')} required={props.isRequired !== false}>
                        <Form.Item name={'communeCode'}
                                   rules={props.isRequired !== false ? [validateUtils.required] : []}>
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
