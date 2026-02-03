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
import { CommuneDto } from "@api/my-shop/index.defs";
import './CreateOrUpdateForm.scss';
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import DateUtil from "@ord-core/utils/date.util";
import { CommuneApiResourceService } from "@api/my-shop/CommuneApiResourceService";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import dayjs from "dayjs";

export const SprayingCampaignCreateOrUpdateForm = () => {
    const thClassName = "py-2 px-1 border border-gray-200";
    const { t } = useTranslation('spraying-campaign');
    const { reportSprayingCampaignStore: mainStore, sessionStore } = useStore();
    const { mode } = mainStore.createOrUpdateModal;
    const form = Form.useFormInstance();
    const user = sessionStore.appSession.user;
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

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);

    const communeId = Form.useWatch("communeId", form);
    useUserMapConfig({ form, setDisableRegion, setDisableProvince, setDisableDistrict, setDisableCommune });

    const endDate = Form.useWatch("endDate", form);
    const startDate = Form.useWatch("startDate", form);
    const disabledStartDate = (curr: any) => {
        return DateUtil.disableAfterOrSame(curr, endDate) || DateUtil.disableBefore(curr, dayjs(new Date())) || DateUtil.disableBefore(curr, dayjs(new Date(1900, 0, 1)));
    }

    const disabledEndDate = (curr: any) => {
        return DateUtil.disableBeforeOrSame(curr, startDate) || DateUtil.disableBefore(curr, dayjs(new Date())) || DateUtil.disableBefore(curr, dayjs(new Date(1900, 0, 1)));
    }
    useEffect(() => {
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
    }, []);
    useEffect(() => {
        if (Utils.isNotNull(communeId) && mainStore.createOrUpdateModal.mode == 'addNew') {
            CommuneApiResourceService.getById({
                id: communeId
            }).then((result: CommuneDto) => {
                const list = [result].map((x) => {
                    return {
                        communeCode: x.code,
                        communeId: x.id,
                        communeName: x.name,
                        numberOfCommunes: 1
                    }
                })
                form.setFieldsValue({
                    reportDetails: list
                })
                if (communeId == user?.communeId) {
                    mainStore.initForm = { ...mainStore.initForm, reportDetails: list }
                }
            })
        }
    }, communeId);

    return (<>
        <Row gutter={16}>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('campaignName')} required>
                    <Form.Item name='name' rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <Input placeholder={t('campaignName')} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('startDate')} required>
                    <Form.Item name='startDate' rules={[ValidateUtils.required]}>
                        <OrdDateInput disabledDate={(current) => disabledStartDate(current)} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>

            <ColSpanResponsive span={6}>
                <FloatLabel label={t('endDate')} required>
                    <Form.Item name='endDate' rules={[ValidateUtils.required]}>
                        <OrdDateInput disabledDate={(current) => disabledEndDate(current)} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>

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
                <div className="max-h-[400px] border border-gray-200 aggregate-case-table ">
                    <table className="min-w-full">
                        <thead className="ant-table-thead">
                            <tr>
                                <th className={thClassName + ' w-[60px] text-center'} rowSpan={2}>
                                    {t('stt')}
                                </th>
                                <th className={thClassName + ' w-[100px] text-center'} rowSpan={2}>
                                    {t('sprayingPlace')} <span className={"red"}> *</span>
                                </th>
                                <th className={thClassName + ' w-[100px] text-center'} rowSpan={2}>
                                    {t('chemicalsUsed')} <span className={"red"}> *</span>
                                </th>
                                <th className={thClassName + ' w-[100px] text-center'} rowSpan={2}>
                                    {t('dilutionRatio')} <span className={"red"}> *</span>
                                </th>
                                <th className={thClassName + ' w-[100px] text-center'} rowSpan={2}>
                                    {t('sprayDosage')} <span className={"red"}> *</span>
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={4}>
                                    {t('aedesDensity')} <span className={"red"}> *</span>
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={4}>
                                    {t('householdsWithAedes')} <span className={"red"}> *</span>
                                </th>

                                <th className={thClassName + ' w-[200px] text-center'} rowSpan={2}>
                                    {t('notes')} <span className={"red"}> *</span>
                                </th>
                            </tr>
                            <tr>
                                <th className={thClassName + ' w-[100px] text-center'}>
                                    {t('before1st')}
                                </th>
                                <th className={thClassName + ' w-[100px] text-center'}>
                                    {t('after1st')}
                                </th>
                                <th className={thClassName + ' w-[100px] text-center'}>
                                    {t('after2nd')}
                                </th>
                                <th className={thClassName + ' w-[100px] text-center'}>
                                    {t('reduction2Sprays')}
                                </th>
                                <th className={thClassName + ' w-[100px] text-center'}>
                                    {t('before1st')}
                                </th>
                                <th className={thClassName + ' w-[100px] text-center'}>
                                    {t('after1st')}
                                </th>
                                <th className={thClassName + ' w-[100px] text-center'}>
                                    {t('after2nd')}
                                </th>
                                <th className={thClassName + ' w-[100px] text-center'}>
                                    {t('reduction2Sprays')}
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
                                                    <Form.Item {...restField} name={[name, "communeName"]} noStyle>
                                                        <Input disabled></Input>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, "chemicalsUsed"]}
                                                        rules={[ValidateUtils.required]}>
                                                        <Input maxLength={255} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, "dilutionRatio"]}
                                                        rules={[ValidateUtils.required]}>
                                                        <Input maxLength={255} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'sprayDosage']}
                                                        rules={[ValidateUtils.required]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            precision={0}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'aedesDensityBefore1st']}
                                                        rules={[ValidateUtils.required]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'aedesDensityAfter1st']}
                                                        rules={[ValidateUtils.required]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'aedesDensityAfter2nd']}
                                                        rules={[ValidateUtils.required]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'densityReduction2Sprays']}
                                                        rules={[ValidateUtils.required, ValidateUtils.min(0), ValidateUtils.max(100)]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField}
                                                        name={[name, 'householdsWithAedesBefore1st']}
                                                        rules={[ValidateUtils.required, ValidateUtils.min(0), ValidateUtils.max(100)]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField}
                                                        name={[name, 'householdsWithAedesAfter1st']}
                                                        rules={[ValidateUtils.required, ValidateUtils.min(0), ValidateUtils.max(100)]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField}
                                                        name={[name, 'householdsWithAedesAfter2nd']}
                                                        rules={[ValidateUtils.required, ValidateUtils.min(0), ValidateUtils.max(100)]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField}
                                                        name={[name, 'householdReduction2Sprays']}
                                                        rules={[ValidateUtils.required, ValidateUtils.min(0), ValidateUtils.max(100)]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                            min={0}
                                                            step={1}
                                                            max={9999999}
                                                            maxLength={8}
                                                            style={{ width: '100%' }} />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'notes']}
                                                        rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                                                        <Input maxLength={255} />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        ))}
                                    </>
                                )}
                            </Form.List>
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
