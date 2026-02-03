import { useTranslation } from "react-i18next";
import { useStore } from "@ord-store/index";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Button, Col, Form, Input, InputNumber, Row } from "antd";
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
import {
    LargeScaleEpidemicDetail,
    ReportLargeScaleDetailDto,
    TypeReportEnum,
} from "@api/my-shop/index.defs";
import { HamletApiResourceService } from "@api/my-shop/HamletApiResourceService";
import './CreateOrUpdateForm.scss';
import Icon, { CloseCircleOutlined } from "@ant-design/icons";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import dateUtil from "@ord-core/utils/date.util";

export const LargeScaleOutbreakCreateOrUpdateForm = () => {
    const thClassName = "py-2 px-1 border border-gray-200";
    const { t } = useTranslation('report-large-scale-outbreak');
    const { reportLargeScaleSummaryStore: mainStore, sessionStore } = useStore();
    const { mode } = mainStore.createOrUpdateModal;
    const form = Form.useFormInstance();

    const typeReport = useWatch('typeReport', form);
    const provinceSelect = useSelectProvince('');
    const yearSelects = UseSelectYear();
    const typeReportSelects = useSelectTypeReport();
    const monthSelects = UseSelectMonth(Form.useWatch("year", form));
    const weekSelects = UseSelectWeek(Form.useWatch("year", form));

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

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);

    const user = sessionStore.appSession.user;
    const communeCode = Form.useWatch("communeCode", form);
    useUserMapConfig({ form, setDisableRegion, setDisableProvince, setDisableDistrict, setDisableCommune });
    useEffect(() => {
        if (mode == 'addNew') {
            form.setFieldsValue({
                year: new Date().getFullYear(),
                typeReport: 'MONTH',
                month: (new Date().getMonth() + 1),
            });
            mainStore.initForm = {
                provinceId: user?.provinceId,
                provinceCode: user?.provinceCode,
                provinceName: user?.provinceName,
                // districtId: user?.districtId,
                // districtCode: user?.districtCode,
                // districtName: user?.districtName,
                communeId: user?.communeId,
                communeCode: user?.communeCode,
                communeName: user?.communeName,
            }
        }
    }, []);

    useEffect(() => {
        if (Utils.isNotNull(communeCode) && mainStore.createOrUpdateModal.mode == 'addNew') {
            HamletApiResourceService.getLstByCommuneId({
                communeId: form.getFieldValue('communeId')
            }).then((result) => {
                const list = result.map((x) => {
                    return {
                        hamletId: x.id,
                        hamletName: x.name,
                        details: [{
                            numberOrder: 1,
                            totalCommune: 1,
                            totalHamlet: 1
                        }],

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
        if (mode == 'addNew') {
            if (form.getFieldValue("typeReport") === TypeReportEnum.MONTH) {
                form.setFieldsValue({
                    month: dateUtil.getCurrentMonth(),
                    week: null
                });
            } else {
                form.setFieldsValue({
                    week: dateUtil.getWeekNumber(new Date()),
                    month: null
                });
            }
        }
    }, [typeReport]);

    useEffect(() => {
        let ret: LargeScaleEpidemicDetail[] = [];
        const reportDetails: ReportLargeScaleDetailDto[] = form.getFieldValue('reportDetails')
        if (Utils.isNullOrEmpty(reportDetails)) {
            return
        }

        for (let i = 0; i < 10; i++) {
            const lst: LargeScaleEpidemicDetail[] = [];
            reportDetails.forEach((d) => {
                if (d.details != undefined && d.details.length > i) {
                    if (!Utils.isNullOrEmpty(d.details[i])) {
                        d.details[i].totalCommune = 1;
                        d.details[i].totalHamlet = 1;
                        lst.push(d.details[i])
                    }
                }
            })
            if (lst.length > 0) {
                const item: LargeScaleEpidemicDetail = {};
                item.numberOrder = i + 1;
                item.totalHousehold = lst.reduce((total, current) => total + (current?.totalHousehold || 0), 0);
                item.totalCommune = lst.reduce((total, current) => total + (current?.totalCommune || 0), 0);
                item.totalHamlet = lst.reduce((total, current) => total + (current?.totalHamlet || 0), 0);
                item.totalMachines = lst.reduce((total, current) => total + (current?.totalMachines || 0), 0);
                item.totalULV = lst.reduce((total, current) => total + (current?.totalULV || 0), 0);
                item.fewUsed = lst.reduce((total, current) => total + (current?.fewUsed || 0), 0);
                item.newCasesAfter14Days = lst.reduce((total, current) => total + (current?.newCasesAfter14Days || 0), 0);
                item.budget = lst.reduce((total, current) => total + (current?.budget || 0), 0);
                ret.push(item)
            } else {
                break;
            }
        }
        form.setFieldValue('summary', ret)
    }, [useWatch('reportDetails', form)]); // Lắng nghe thay đổi dữ liệu trong form

    const disableDate = (current: any) => {
        return Utils.disableDate(current);
    }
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
        </Row>
        <Row gutter={16}>
            <ColSpanResponsive span={24}>
                <div className="div-aggregate-outbreak mt-5">
                    <table className="min-w-full">
                        <thead className="ant-table-thead">
                            <tr>
                                <th className={thClassName + ' w-[50px] text-center'} rowSpan={2}>
                                    {t('tableHeader1No')}
                                </th>
                                <th className={thClassName + ' w-[150px] text-center'} rowSpan={2}>
                                    {t('tableHeader1Address')}
                                </th>
                                <th className={thClassName + ' w-[200px] text-center'} rowSpan={2}>
                                    {t('tableHeader1Date')} <span className={"red"}> *</span>
                                </th>
                                {/*<th className={thClassName + ' w-[80px] text-center'} rowSpan={2}>*/}
                                {/*    {t('tableHeader1Commune')}*/}
                                {/*</th>*/}
                                <th className={thClassName + ' w-[80px] text-center'} rowSpan={2}>
                                    {t('tableHeader1Hamlet')}
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'} rowSpan={2}>
                                    {t('tableHeader1Family')} <span className={"red"}> *</span>
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={4}>
                                    {t('tableHeader1Device')}
                                </th>
                                <th className={thClassName + ' w-[150px] text-center'} rowSpan={2}>
                                    {t('tableHeader1Source')}
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'} rowSpan={2}>
                                    {t('tableHeader1Detect')}
                                </th>
                                {mode != 'viewDetail' &&
                                    <th className={thClassName + ' w-[80px] text-center'} rowSpan={4}>
                                        {t('tableHeader1Action')}
                                    </th>}
                            </tr>
                            <tr>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    {t('tableHeader21')}
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    {t('tableHeader22')}<span className={"red"}> *</span>
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'}>
                                    {t('tableHeader23')}<span className={"red"}> *</span>
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    {t('tableHeader24')}<span className={"red"}> *</span>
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
                                                    <table className="child-table">
                                                        <tbody>
                                                            <Form.List name={[name, "details"]}>
                                                                {(fields, { add, remove }) => (
                                                                    <>
                                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                                            <tr key={key}>
                                                                                <td style={{ display: 'flex' }}>
                                                                                    <span>{t('numberOrder')} {index + 1}</span>
                                                                                    <Form.Item {...restField}
                                                                                        name={[name, "containmentTime"]}
                                                                                  
                                                                                        rules={[ValidateUtils.required]}>
                                                                                        <OrdDateInput
                                                                                            disabledDate={(current) => disableDate(current)} />
                                                                                    </Form.Item>
                                                                                    <Form.Item {...restField}
                                                                                        name={[name, "numberOrder"]}
                                                                                        noStyle hidden
                                                                                        initialValue={index + 1}> </Form.Item>
                                                                                </td>

                                                                            </tr>
                                                                        ))}
                                                                    </>
                                                                )}
                                                            </Form.List>
                                                        </tbody>
                                                    </table>
                                                </td>
                                                <td>
                                                    <table className="child-table">
                                                        <tbody>
                                                            <Form.List name={[name, "details"]}>
                                                                {(fields, { add, remove }) => (
                                                                    <>
                                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                                            <tr key={key}>
                                                                                <td>
                                                                                    <Form.Item {...restField}
                                                                                        name={[name, "totalCommune"]}
                                                                                        noStyle>
                                                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                                            disabled={true}
                                                                                            min={0} step={1}
                                                                                            max={9999999}
                                                                                            maxLength={8}
                                                                                            style={{ width: '100%' }} />
                                                                                    </Form.Item>
                                                                                </td>
                                                                            </tr>
                                                                        ))}
                                                                    </>
                                                                )}
                                                            </Form.List>
                                                        </tbody>
                                                    </table>
                                                </td>
                                                <td>
                                                    <table className="child-table">
                                                        <tbody>
                                                            <Form.List name={[name, "details"]}>
                                                                {(fields, { add, remove }) => (
                                                                    <>
                                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                                            <tr key={key}>
                                                                                <td>
                                                                                    <Form.Item {...restField}
                                                                                        name={[name, "totalHamlet"]}
                                                                                        noStyle>
                                                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                                            min={0} step={1}
                                                                                            disabled={true}
                                                                                            max={9999999}
                                                                                            maxLength={8}
                                                                                            style={{ width: '100%' }} />
                                                                                    </Form.Item>
                                                                                </td>
                                                                            </tr>
                                                                        ))}
                                                                    </>
                                                                )}
                                                            </Form.List>
                                                        </tbody>
                                                    </table>
                                                </td>
                                                <td>
                                                    <table className="child-table">
                                                        <tbody>
                                                            <Form.List name={[name, "details"]}>
                                                                {(fields, { add, remove }) => (
                                                                    <>
                                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                                            <tr key={key}>
                                                                                <td>
                                                                                    <Form.Item {...restField}
                                                                                        name={[name, "totalHousehold"]}
                                                                                       
                                                                                        rules={[ValidateUtils.required]}>
                                                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                                            min={0} step={1}
                                                                                            max={9999999}
                                                                                            maxLength={8}
                                                                                            style={{ width: '100%' }} />
                                                                                    </Form.Item>
                                                                                </td>
                                                                            </tr>
                                                                        ))}
                                                                    </>
                                                                )}
                                                            </Form.List>
                                                        </tbody>
                                                    </table>
                                                </td>
                                                <td>
                                                    <table className="child-table">
                                                        <tbody>
                                                            <Form.List name={[name, "details"]}>
                                                                {(fields, { add, remove }) => (
                                                                    <>
                                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                                            <tr key={key}>
                                                                                <td>
                                                                                    <Form.Item {...restField}
                                                                                        name={[name, "totalMachines"]}
                                                                                        noStyle>
                                                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                                            min={0} step={1}
                                                                                            max={9999999}
                                                                                            maxLength={8}
                                                                                            style={{ width: '100%' }} />
                                                                                    </Form.Item>
                                                                                </td>
                                                                            </tr>
                                                                        ))}
                                                                    </>
                                                                )}
                                                            </Form.List>
                                                        </tbody>
                                                    </table>
                                                </td>
                                                <td>
                                                    <table className="child-table">
                                                        <tbody>
                                                            <Form.List name={[name, "details"]}>
                                                                {(fields, { add, remove }) => (
                                                                    <>
                                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                                            <tr key={key}>
                                                                                <td>
                                                                                    <Form.Item {...restField}
                                                                                        name={[name, "totalULV"]}
                                                                                      
                                                                                        rules={[ValidateUtils.required]}>
                                                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                                            min={0} step={1}
                                                                                            max={9999999}
                                                                                            maxLength={8}
                                                                                            style={{ width: '100%' }} />
                                                                                    </Form.Item>
                                                                                </td>
                                                                            </tr>
                                                                        ))}
                                                                    </>
                                                                )}
                                                            </Form.List>
                                                        </tbody>
                                                    </table>
                                                </td>
                                                <td>
                                                    <table className="child-table">
                                                        <tbody>
                                                            <Form.List name={[name, "details"]}>
                                                                {(fields, { add, remove }) => (
                                                                    <>
                                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                                            <tr key={key}>
                                                                                <td>
                                                                                    <Form.Item {...restField}
                                                                                        name={[name, "chemicalName"]}
                                                                                      
                                                                                        rules={[ValidateUtils.required]}>
                                                                                        <Input maxLength={255}
                                                                                            allowClear></Input>
                                                                                    </Form.Item>
                                                                                </td>
                                                                            </tr>
                                                                        ))}
                                                                    </>
                                                                )}
                                                            </Form.List>
                                                        </tbody>
                                                    </table>
                                                </td>
                                                <td>
                                                    <table className="child-table">
                                                        <tbody>
                                                            <Form.List name={[name, "details"]}>
                                                                {(fields, { add, remove }) => (
                                                                    <>
                                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                                            <tr key={key}>
                                                                                <td>
                                                                                    <Form.Item {...restField}
                                                                                        name={[name, "fewUsed"]}
                                                                                    
                                                                                        rules={[ValidateUtils.required]}>
                                                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                                            min={0} step={1}
                                                                                            max={9999999}
                                                                                            maxLength={8}
                                                                                            style={{ width: '100%' }} />
                                                                                    </Form.Item>
                                                                                </td>
                                                                            </tr>
                                                                        ))}
                                                                    </>
                                                                )}
                                                            </Form.List>
                                                        </tbody>
                                                    </table>
                                                </td>
                                                <td>
                                                    <table className="child-table">
                                                        <tbody>
                                                            <Form.List name={[name, "details"]}>
                                                                {(fields, { add, remove }) => (
                                                                    <>
                                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                                            <tr key={key}>
                                                                                <td>
                                                                                    <Form.Item {...restField}
                                                                                        name={[name, "budget"]}
                                                                                        noStyle>
                                                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                                            min={0} step={1}
                                                                                            max={999999999999}
                                                                                            maxLength={12}
                                                                                            style={{ width: '100%' }} />
                                                                                    </Form.Item>
                                                                                </td>
                                                                            </tr>
                                                                        ))}
                                                                    </>
                                                                )}
                                                            </Form.List>
                                                        </tbody>
                                                    </table>
                                                </td>
                                                <td>
                                                    <table className="child-table">
                                                        <tbody>
                                                            <Form.List name={[name, "details"]}>
                                                                {(fields, { add, remove }) => (
                                                                    <>
                                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                                            <tr key={key}>
                                                                                <td>
                                                                                    <Form.Item {...restField}
                                                                                        name={[name, "newCasesAfter14Days"]}
                                                                                        noStyle>
                                                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                                            min={0} step={1}
                                                                                            max={9999999}
                                                                                            maxLength={8}
                                                                                            style={{ width: '100%' }} />
                                                                                    </Form.Item>
                                                                                </td>
                                                                            </tr>
                                                                        ))}
                                                                    </>
                                                                )}
                                                            </Form.List>
                                                        </tbody>
                                                    </table>
                                                </td>
                                                {mode != 'viewDetail' &&
                                                    <td>
                                                        <table className="child-table">
                                                            <tbody>
                                                                <Form.List name={[name, "details"]}>
                                                                    {(fields, { add, remove }) => (
                                                                        <>
                                                                            {fields.map(({
                                                                                key,
                                                                                name,
                                                                                ...restField
                                                                            }, index) => (
                                                                                <tr key={key}>
                                                                                    <td style={{ display: 'flex' }}>
                                                                                        <Button hidden={index === 0}
                                                                                            type="primary"
                                                                                            onClick={() => remove(index)}
                                                                                            style={{ background: 'red' }}><CloseCircleOutlined />
                                                                                        </Button>
                                                                                        <Button type="primary"
                                                                                            onClick={() => add({ time: "" })}
                                                                                            icon={<IconlyLight
                                                                                                width={22}
                                                                                                type={'Plus.svg'} />}>
                                                                                        </Button>
                                                                                    </td>
                                                                                </tr>
                                                                            ))}
                                                                        </>
                                                                    )}
                                                                </Form.List>
                                                            </tbody>
                                                        </table>
                                                    </td>}
                                            </tr>
                                        ))}
                                    </>
                                )}
                            </Form.List>
                            {/* {mode == 'viewDetail' && */}
                            <tr className="even:bg-gray-50 grid-form">
                                <td className="text-center" colSpan={2}>
                                    {t('Sum')}
                                </td>
                                <td>
                                    <table className="child-table">
                                        <tbody>
                                            <Form.List name={['summary']}>
                                                {(fields, { add, remove }) => (
                                                    <>
                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                            <tr key={key}>
                                                                <td style={{ display: 'flex' }}>
                                                                    {t('numberOrder')} {form.getFieldValue(["summary", name, "numberOrder"])}
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </>
                                                )}
                                            </Form.List>
                                        </tbody>
                                    </table>
                                </td>
                                <td>
                                    <table className="child-table">
                                        <tbody>
                                            <Form.List name={['summary']}>
                                                {(fields, { add, remove }) => (
                                                    <>
                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                            <tr key={key}>
                                                                <td>
                                                                    <span>{form.getFieldValue(["summary", name, "totalCommune"])}</span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </>
                                                )}
                                            </Form.List>
                                        </tbody>
                                    </table>
                                </td>
                                <td>
                                    <table className="child-table">
                                        <tbody>
                                            <Form.List name={['summary']}>
                                                {(fields, { add, remove }) => (
                                                    <>
                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                            <tr key={key}>
                                                                <td>
                                                                    <span>{form.getFieldValue(["summary", name, "totalHamlet"])}</span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </>
                                                )}
                                            </Form.List>
                                        </tbody>
                                    </table>
                                </td>
                                <td>
                                    <table className="child-table">
                                        <tbody>
                                            <Form.List name={['summary']}>
                                                {(fields, { add, remove }) => (
                                                    <>
                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                            <tr key={key}>
                                                                <td>
                                                                    <span>{form.getFieldValue(["summary", name, "totalHousehold"])}</span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </>
                                                )}
                                            </Form.List>
                                        </tbody>
                                    </table>
                                </td>
                                <td>
                                    <table className="child-table">
                                        <tbody>
                                            <Form.List name={['summary']}>
                                                {(fields, { add, remove }) => (
                                                    <>
                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                            <tr key={key}>
                                                                <td>
                                                                    <span>{form.getFieldValue(["summary", name, "totalMachines"])}</span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </>
                                                )}
                                            </Form.List>
                                        </tbody>
                                    </table>
                                </td>
                                <td>
                                    <table className="child-table">
                                        <tbody>
                                            <Form.List name={['summary']}>
                                                {(fields, { add, remove }) => (
                                                    <>
                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                            <tr key={key}>
                                                                <td>
                                                                    <span>{form.getFieldValue(["summary", name, "totalULV"])}</span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </>
                                                )}
                                            </Form.List>
                                        </tbody>
                                    </table>
                                </td>
                                <td>
                                </td>
                                <td>
                                    <table className="child-table">
                                        <tbody>
                                            <Form.List name={['summary']}>
                                                {(fields, { add, remove }) => (
                                                    <>
                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                            <tr key={key}>
                                                                <td>
                                                                    <span>{form.getFieldValue(["summary", name, "fewUsed"])}</span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </>
                                                )}
                                            </Form.List>
                                        </tbody>
                                    </table>
                                </td>
                                <td>
                                    <table className="child-table">
                                        <tbody>
                                            <Form.List name={['summary']}>
                                                {(fields, { add, remove }) => (
                                                    <>
                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                            <tr key={key}>
                                                                <td>
                                                                    <span>{form.getFieldValue(["summary", name, "budget"])}</span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </>
                                                )}
                                            </Form.List>
                                        </tbody>
                                    </table>
                                </td>
                                <td>
                                    <table className="child-table">
                                        <tbody>
                                            <Form.List name={['summary']}>
                                                {(fields, { add, remove }) => (
                                                    <>
                                                        {fields.map(({ key, name, ...restField }, index) => (
                                                            <tr key={key}>
                                                                <td>
                                                                    <span>{form.getFieldValue(["summary", name, "newCasesAfter14Days"])}</span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </>
                                                )}
                                            </Form.List>
                                        </tbody>
                                    </table>
                                </td>
                            </tr>
                            {/* } */}
                        </tbody>
                    </table>
                </div>
            </ColSpanResponsive>

        </Row>
        <Form.Item name={'provinceId'} hidden>
            <Input />
        </Form.Item>
        {/*<Form.Item name={'districtId'} hidden>*/}
        {/*    <Input />*/}
        {/*</Form.Item>*/}
        <Form.Item name={'communeId'} hidden>
            <Input />
        </Form.Item>
        <Form.Item name={'provinceName'} hidden />
        {/*<Form.Item name={'districtName'} hidden />*/}
        <Form.Item name={'communeName'} hidden />
    </>
    )
}
