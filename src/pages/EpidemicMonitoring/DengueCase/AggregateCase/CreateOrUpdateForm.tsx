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
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import Utils from "@ord-core/utils/utils";
import { useWatch } from "antd/es/form/Form";
import { UseSelectYear } from "@ord-components/forms/select/selectDataSource/useSelectYear";
import { useSelectTypeReport } from "@ord-components/forms/select/selectDataSource/useSelectTypeReport";
import { UseSelectMonth } from "@ord-components/forms/select/selectDataSource/useSelectMonth";
import { UseSelectWeek } from "@ord-components/forms/select/selectDataSource/useSelectWeek";
import './CreateOrUpdateForm.scss';
import { HamletApiResourceService } from "@api/my-shop/HamletApiResourceService";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import { TypeReportEnum } from "@api/my-shop/index.defs";
import DateUtil from "@ord-core/utils/date.util";

export const AggregateCaseCreateOrUpdateForm = () => {
    const thClassName = "py-2 px-1 border border-gray-200";
    const { t } = useTranslation('report-case-summary');
    const { reportCaseSummaryStore: mainStore, sessionStore } = useStore();
    const { mode } = mainStore.createOrUpdateModal;
    const form = Form.useFormInstance();

    const typeReport = useWatch('typeReport', form);
    const provinceSelect = useSelectProvince(null);
    const yearSelects = UseSelectYear();
    const typeReportSelects = useSelectTypeReport();
    const monthSelects = UseSelectMonth(Form.useWatch("year", form));
    const weekSelects = UseSelectWeek(Form.useWatch("year", form));
    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
    }

    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
    }

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);
    const user = sessionStore.appSession.user;
    const communeCode = Form.useWatch("communeCode", form);
    useUserMapConfig({ form, setDisableRegion, setDisableProvince, setDisableCommune });

    useEffect(() => {
        if (mode == 'addNew') {
            let initData = mainStore.createOrUpdateModal.entityData;
            if (initData == null) {
                form.setFieldsValue({
                    year: new Date().getFullYear(),
                    typeReport: 'MONTH',
                    month: (new Date().getMonth() + 1),
                });
            } else {
                form.setFieldsValue({ ...initData })
            }

            mainStore.initForm = {
                provinceId: user?.provinceId,
                provinceCode: user?.provinceCode,
                provinceName: user?.provinceName,
                communeId: user?.communeId,
                communeCode: user?.communeCode,
                communeName: user?.communeName,
            }
        }
    }, [mode]);

    useEffect(() => {
        if (Utils.isNotNull(communeCode) && mainStore.createOrUpdateModal.mode == 'addNew') {
            HamletApiResourceService.getLstByCommuneId({
                communeId: form.getFieldValue('communeId')
            }).then((result) => {
                const list = result.map((x) => {
                    return {
                        hamletCode: x.code,
                        hamletId: x.id,
                        hamletName: x.name
                    }
                })
                form.setFieldsValue({
                    reportDetails: list
                })
                if (communeCode == user?.communeCode) {
                    mainStore.initForm = { ...mainStore.initForm, reportDetails: list }
                }
            })
        }
    }, communeCode);

    useEffect(() => {
        if (mode == 'addNew' && mainStore.createOrUpdateModal.entityData == null) {
            if (form.getFieldValue("typeReport") === TypeReportEnum.MONTH) {
                form.setFieldsValue({
                    month: DateUtil.getCurrentMonth(),
                    week: null
                });
            } else {
                form.setFieldsValue({
                    week: DateUtil.getWeekNumber(new Date()),
                    month: null
                });
            }
        }
    }, [typeReport]);

    const totalSum = useMemo(() => {
        const values = form.getFieldValue("reportDetails") || [];

        return values.reduce((acc: any, item: any) => {
            item.totalCase = (item?.totalWarningCase || 0) + (item?.totalDengueCase || 0);
            item.cumulativeCase = (item?.cumulativeWarningCase || 0) + (item?.cumulativeDengueCase || 0);
            acc.totalWarningCase += item?.totalWarningCase || 0;
            acc.warningCaseUnder15 += item?.warningCaseUnder15 || 0;
            acc.cumulativeWarningCase += item?.cumulativeWarningCase || 0;
            acc.totalDengueCase += item?.totalDengueCase || 0;
            acc.dengueCasesUnder15 += item?.dengueCasesUnder15 || 0;
            acc.cumulativeDengueCase += item?.cumulativeDengueCase || 0;
            acc.totalCase += item?.totalCase || 0;
            acc.cumulativeCase += item?.cumulativeCase || 0;
            acc.totalDeath += item?.totalDeath || 0;
            acc.deathUnder15 += item?.deathUnder15 || 0;
            acc.cumulativeDeath += item?.cumulativeDeath || 0;
            return acc;
        }, {
            totalWarningCase: 0, warningCaseUnder15: 0, cumulativeWarningCase: 0,
            totalDengueCase: 0, dengueCasesUnder15: 0, cumulativeDengueCase: 0,
            totalCase: 0, cumulativeCase: 0, totalDeath: 0,
            deathUnder15: 0, cumulativeDeath: 0
        });

    }, [useWatch('reportDetails', form)]); // Lắng nghe thay đổi dữ liệu trong form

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
            {/*<ColSpanResponsive span={6}>*/}
            {/*    <FloatLabel label={t('District')} required={true}>*/}
            {/*        <Form.Item name={'districtCode'} rules={[ValidateUtils.required]}>*/}
            {/*            <OrdSelect*/}
            {/*                datasource={districtOptions}*/}
            {/*                onChange={setDistrictState}*/}
            {/*                disabled={disableDistrict || mode != "addNew"}*/}
            {/*                allowClear*/}
            {/*            />*/}
            {/*        </Form.Item>*/}
            {/*    </FloatLabel>*/}
            {/*</ColSpanResponsive>*/}
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('Commune')} required={true}>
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

            <ColSpanResponsive span={24}>
                <div className="max-h-[500px] border border-gray-200 aggregate-case-table ">
                    <table className="min-w-full">
                        <thead className="ant-table-thead">
                            <tr>
                                <th className={thClassName + ' w-[60px] text-center'} rowSpan={3}>
                                    {t('tableHeader1No')}
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'} rowSpan={3}>
                                    {t('tableHeader1Address')}
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={8}>
                                    {t('tableHeader1NumberCheck')}
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={3}>
                                    {t('tableHeader1NumberDie')}
                                </th>
                            </tr>
                            <tr>
                                <th className={thClassName + ' text-center'} colSpan={3}>
                                    {t('tableHeader2Noti')}
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={3}>
                                    {t('tableHeader2Critical')}
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                    {t('tableHeader2Total')}
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                    {t('tableHeader2Sum')}
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                    {t('tableHeader2Die')}
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'} rowSpan={2}>
                                    {t('tableHeader2Child')}
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                    {t('tableHeader2TotalDie')}
                                </th>
                            </tr>
                            <tr>
                                <th className={thClassName + ' w-[120px] text-center'}>
                                    {t('tableHeader3')}
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    {t('tableHeader3Child')}
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'}>
                                    {t('tableHeader3Total')}
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'}>
                                    {t('tableHeader3')}
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    {t('tableHeader3Child')}
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'}>
                                    {t('tableHeader3Total')}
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
                                                    <Form.Item {...restField} name={[name, "hamletName"]} noStyle>
                                                        <Input disabled></Input>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'totalWarningCase']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'warningCaseUnder15']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'cumulativeWarningCase']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }}
                                                            disabled={true}
                                                        />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'totalDengueCase']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'dengueCasesUnder15']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'cumulativeDengueCase']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            disabled={true}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'totalCase']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            disabled={true}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'cumulativeCase']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            disabled={true}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'totalDeath']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'deathUnder15']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'cumulativeDeath']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            disabled={true}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        ))}
                                    </>
                                )}
                            </Form.List>
                            <tr className="even:bg-gray-50 grid-form total-row">
                                <td className="text-center" />
                                <td><span>{t('Sum')}</span></td>
                                <td><span>{totalSum.totalWarningCase}</span></td>
                                <td><span>{totalSum.warningCaseUnder15}</span></td>
                                <td><span>{totalSum.cumulativeWarningCase}</span></td>
                                <td><span>{totalSum.totalDengueCase}</span></td>
                                <td><span>{totalSum.dengueCasesUnder15}</span></td>
                                <td><span>{totalSum.cumulativeDengueCase}</span></td>
                                <td><span>{totalSum.totalCase}</span></td>
                                <td><span>{totalSum.cumulativeCase}</span></td>
                                <td><span>{totalSum.totalDeath}</span></td>
                                <td><span>{totalSum.deathUnder15}</span></td>
                                <td><span>{totalSum.cumulativeDeath}</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </ColSpanResponsive>
        </Row>
        <Form.Item name={'provinceId'} hidden>
            <Input />
        </Form.Item>
        <Form.Item name={'communeId'} hidden>
            <Input />
        </Form.Item>
        <Form.Item name={'provinceName'} hidden />
        <Form.Item name={'communeName'} hidden />
    </>
    )
}
