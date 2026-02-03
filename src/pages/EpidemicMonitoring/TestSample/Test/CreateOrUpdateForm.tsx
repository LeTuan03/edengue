import { useTranslation } from "react-i18next";
import { useStore } from "@ord-store/index";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Col, Form, Input, InputNumber, Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import React, { useEffect, useMemo, useState } from "react";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import Utils from "@ord-core/utils/utils";
import { useWatch } from "antd/es/form/Form";
import { UseSelectYear } from "@ord-components/forms/select/selectDataSource/useSelectYear";
import { useSelectTypeReport } from "@ord-components/forms/select/selectDataSource/useSelectTypeReport";
import { UseSelectMonth } from "@ord-components/forms/select/selectDataSource/useSelectMonth";
import { UseSelectWeek } from "@ord-components/forms/select/selectDataSource/useSelectWeek";
import './CreateOrUpdateForm.scss';
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import { DistrictDto, UserTypeEnum } from "@api/my-shop/index.defs";
import { DistrictApiResourceService } from "@api/my-shop/DistrictApiResourceService";
import TextArea from "antd/es/input/TextArea";
import { useSelectTestContent } from "@ord-components/forms/select/selectDataSource/useSelectTestContent";

export const TestSampleCreateOrUpdateForm = () => {
    const thClassName = "py-2 px-1 border border-gray-200";
    const { t } = useTranslation('test-sample');
    const { reportTestSampleStore: mainStore, sessionStore } = useStore();
    const { mode } = mainStore.createOrUpdateModal;
    const form = Form.useFormInstance();

    const typeReport = useWatch('typeReport', form);
    const provinceSelect = useSelectProvince('');
    const yearSelects = UseSelectYear();
    const typeReportSelects = useSelectTypeReport();
    const monthSelects = UseSelectMonth(Form.useWatch("year", form));
    const weekSelects = UseSelectWeek(Form.useWatch("year", form));
    const testContentOptions = useSelectTestContent();

    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
    }

    const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    const setDistrictState = (code: string, value: any) => {
        Utils.setDistrictState(code, value, form);
    }

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);

    const districtId = Form.useWatch("districtId", form);
    useUserMapConfig({ form, setDisableRegion, setDisableProvince, setDisableDistrict });

    const userType = sessionStore.user?.userType;
    const isSA = sessionStore.user?.isSuperAdmin;
    useEffect(() => {
        form.setFieldsValue({
            year: new Date().getFullYear(),
            typeReport: 'MONTH',
            month: new Date().getMonth() + 1
        });
    }, []);

    useEffect(() => {
        if (Utils.isNotNull(districtId) && mainStore.createOrUpdateModal.mode == 'addNew') {
            DistrictApiResourceService.getById({
                id: districtId
            }).then((result: DistrictDto) => {
                const list = [result].map((x) => {
                    return {
                        districtCode: x.code,
                        districtId: x.id,
                        districtName: x.name
                    }
                })
                form.setFieldsValue({
                    reportDetails: list
                })
            })
        }
    }, districtId);

    const totalSum = useMemo(() => {
        const values = form.getFieldValue("reportDetails") || [];
        const d1SampleCount = values.reduce((sum: number, item: any) => sum + (item?.d1SampleCount || 0), 0);
        const d2SampleCount = values.reduce((sum: number, item: any) => sum + (item?.d2SampleCount || 0), 0);
        const d3SampleCount = values.reduce((sum: number, item: any) => sum + (item?.d3SampleCount || 0), 0);
        const d4SampleCount = values.reduce((sum: number, item: any) => sum + (item?.d4SampleCount || 0), 0);
        const totalSamples = values.reduce((sum: number, item: any) => sum + (item?.totalSamples || 0), 0);
        const macElisaPositive = values.reduce((sum: number, item: any) => sum + (item?.macElisaPositive || 0), 0);
        const macElisaTests = values.reduce((sum: number, item: any) => sum + (item?.macElisaTests || 0), 0);
        const pendingTypingSamples = values.reduce((sum: number, item: any) => sum + (item?.pendingTypingSamples || 0), 0);
        const pendingMacElisaTests = values.reduce((sum: number, item: any) => sum + (item?.pendingMacElisaTests || 0), 0);
        return {
            d1SampleCount, d2SampleCount, d3SampleCount, d4SampleCount, totalSamples,
            macElisaPositive, macElisaTests, pendingTypingSamples, pendingMacElisaTests
        };
    }, [useWatch('reportDetails', form)]);

    return (<>
        <Row gutter={16}>
            <Form.Item name='level' hidden />
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('year')} required>
                    <Form.Item name='year' rules={[ValidateUtils.required]}>
                        <OrdSelect allowClear={true} datasource={yearSelects}
                            disabled={mode != "addNew"}></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('typeReport')} required>
                    <Form.Item name='typeReport' rules={[ValidateUtils.required]}>
                        <OrdSelect allowClear={true} datasource={typeReportSelects} disabled={mode != "addNew"}
                        ></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            {typeReport == 'MONTH' ?
                <ColSpanResponsive span={6}>
                    <FloatLabel label={t('month')} required>
                        <Form.Item name='month' rules={[ValidateUtils.required]}>
                            <OrdSelect allowClear={true} datasource={monthSelects}
                                disabled={mode != "addNew"}></OrdSelect>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                : <ColSpanResponsive span={6}>
                    <FloatLabel label={t('week')} required>
                        <Form.Item name='week' rules={[ValidateUtils.required]}>
                            <OrdSelect allowClear={true} datasource={weekSelects}
                                disabled={mode != "addNew"}></OrdSelect>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
            }
            <Col span={6}></Col>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('Province')} required={true}>
                    <Form.Item name={'provinceCode'} rules={[ValidateUtils.required]}>
                        <OrdSelect allowClear={true} onChange={setProvinceState}
                            disabled={disableProvince || mode != "addNew"}
                            datasource={provinceSelect} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('District')} required={true}>
                    <Form.Item name={'districtCode'} rules={[ValidateUtils.required]}>
                        <OrdSelect
                            datasource={districtOptions}
                            onChange={setDistrictState}
                            disabled={disableDistrict || mode != "addNew"}
                            allowClear
                        />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <div className="max-h-[400px] border border-gray-200 aggregate-case-table ">
                    <table className="min-w-full">
                        <thead className="ant-table-thead">
                            <tr>
                                <th className={thClassName + ' w-[60px] text-center'} rowSpan={2}>
                                    {t('sttRow')}
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                {t('region')}
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={6}>
                                {t('sampleCount')}
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={2}>
                                {t('macElisa')}
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                {t('pendingTypingSamples')}
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                {t('pendingMacElisaTests')}
                                </th>
                                <th className={thClassName + ' w-[200px] text-center'} rowSpan={2}>
                                {t('notes')}
                                </th>
                            </tr>
                            <tr>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                {t('content')}
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                {t('d1SampleCount')}
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                {t('d2SampleCount')}
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                {t('d3SampleCount')}
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                {t('d4SampleCount')}
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                {t('totalSamples')}
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                {t('macElisaPositive')}
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                {t('macElisaTests')}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <Form.List name="reportDetails">
                                {(fields, { add, remove }) => (
                                    <>
                                        {fields.map(({ key, name, ...restField }, index) => (
                                            <tr className="even:bg-gray-50 grid-form" key={key}>
                                                <td className="text-center">
                                                    <span>{index + 1}</span>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, "districtName"]} noStyle>
                                                        <Input disabled></Input>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, "content"]} noStyle>
                                                        <OrdSelect
                                                            datasource={testContentOptions}
                                                            allowClear
                                                        />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, "d1SampleCount"]} noStyle>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            precision={0}
                                                            disabled={userType === UserTypeEnum.PROVINCE && !isSA}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'd2SampleCount']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            precision={0}
                                                            disabled={userType === UserTypeEnum.PROVINCE && !isSA}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'd3SampleCount']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            precision={0}
                                                            disabled={userType === UserTypeEnum.PROVINCE && !isSA}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'd4SampleCount']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            precision={0}
                                                            disabled={userType === UserTypeEnum.PROVINCE && !isSA}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'totalSamples']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            precision={0}
                                                            disabled={userType === UserTypeEnum.PROVINCE && !isSA}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'macElisaPositive']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            precision={0}
                                                            disabled={userType !== UserTypeEnum.PROVINCE && !isSA}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'macElisaTests']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            precision={0}
                                                            disabled={userType !== UserTypeEnum.PROVINCE && !isSA}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'pendingTypingSamples']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            precision={0}
                                                            disabled={userType !== UserTypeEnum.PROVINCE && !isSA}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'pendingMacElisaTests']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            precision={0}
                                                            disabled={userType !== UserTypeEnum.PROVINCE && !isSA}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'notes']}
                                                        rules={[ValidateUtils.maxLength(255)]}>
                                                        <TextArea rows={2} />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        ))}
                                    </>
                                )}
                            </Form.List>
                            <tr className="even:bg-gray-50 grid-form total-row">
                                <td />
                                <td><span>{t('Sum')}</span></td>
                                <td />
                                <td><span>{totalSum.d1SampleCount}</span></td>
                                <td><span>{totalSum.d2SampleCount}</span></td>
                                <td><span>{totalSum.d3SampleCount}</span></td>
                                <td><span>{totalSum.d4SampleCount}</span></td>
                                <td><span>{totalSum.totalSamples}</span></td>
                                <td><span>{totalSum.macElisaPositive}</span></td>
                                <td><span>{totalSum.macElisaTests}</span></td>
                                <td><span>{totalSum.pendingTypingSamples}</span></td>
                                <td><span>{totalSum.pendingMacElisaTests}</span></td>
                                <td />
                            </tr>
                        </tbody>
                    </table>
                </div>
            </ColSpanResponsive>
        </Row>
        <Form.Item name={'provinceId'} hidden>
            <Input />
        </Form.Item>
        <Form.Item name={'districtId'} hidden>
            <Input />
        </Form.Item>
        <Form.Item name={'provinceName'} hidden />
        <Form.Item name={'districtName'} hidden />
    </>
    )
}
