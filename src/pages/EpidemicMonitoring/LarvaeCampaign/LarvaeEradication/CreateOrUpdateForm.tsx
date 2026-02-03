import { useTranslation } from "react-i18next";
import { useStore } from "@ord-store/index";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Col, Form, Input, InputNumber, Row, Tabs, TabsProps } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import React, { useEffect, useState } from "react";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import Utils from "@ord-core/utils/utils";
import { CommuneDto } from "@api/my-shop/index.defs";
import './CreateOrUpdateForm.scss';
import { CommuneApiResourceService } from "@api/my-shop/CommuneApiResourceService";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import DateUtil from "@ord-core/utils/date.util";
import TextArea from "antd/es/input/TextArea";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import { useSelectLarvaeCampaignLevel } from "@ord-components/forms/select/selectDataSource/useSelectLarvaeCampaignLevel";
import { useSelectLarvaeCampaignYesNo } from "@ord-components/forms/select/selectDataSource/useSelectLarvaeCampaignYesNo";
import dayjs from "dayjs";
import { useSelectLarvaeCampaignType } from "@ord-components/forms/select/selectDataSource/useSelectLarvaeCampaignType";

export const LarvaeEradicationCreateOrUpdateForm = () => {
    const thClassName = "py-2 px-1 border border-gray-200";
    const { t } = useTranslation('report-larvae-vector');
    const { reportLarvaeCampaignStore: mainStore, sessionStore } = useStore();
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
    const larvaeCampaignLevelOptions = useSelectLarvaeCampaignLevel();
    const larvaeCampaignYesNoOptions = useSelectLarvaeCampaignYesNo();
    const endDate = Form.useWatch("endDate", form);
    const startDate = Form.useWatch("startDate", form);
    const disabledStartDate = (curr: any) => {
        return DateUtil.disableAfterOrSame(curr, endDate) || DateUtil.disableBefore(curr, dayjs(new Date())) || DateUtil.disableBefore(curr, dayjs(new Date(1900, 0, 1)));
    }

    const disabledEndDate = (curr: any) => {
        return DateUtil.disableBeforeOrSame(curr, startDate) || DateUtil.disableBefore(curr, dayjs(new Date())) || DateUtil.disableBefore(curr, dayjs(new Date(1900, 0, 1)));
    }

    useUserMapConfig({ form, setDisableRegion, setDisableProvince, setDisableDistrict, setDisableCommune });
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
    const items: TabsProps['items'] = [{
        key: '1',
        label: t('cd1Title'),
        children: (
            <Row gutter={18}>
                <ColSpanResponsive span={24}>
                    <div className="max-h-[400px] border border-gray-200 aggregate-case-table ">
                        <table className="min-w-full">
                            <thead className="ant-table-thead">
                                <tr>
                                    {/* <th className={thClassName + ' w-[60px] text-center'} rowSpan={3}>
                                        STT
                                    </th> */}
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={3}>
                                        {t('region')} <span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={3}>
                                        {t('numberOfCommunes')}<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={3}>
                                        {t('numberOfParticipants')}<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' text-center'} colSpan={6}>
                                        {t('participantsByGroup')} (<span className={"red"}> *</span><span className={"red"}> *</span>)
                                    </th>
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={3}>
                                        {t('numberOfNonParticipants')}
                                    </th>
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={3}>
                                        {t('numberParticipatingHouseholds')}<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={3}>
                                        {t('budget')}<span className={"red"}> *</span>
                                    </th>
                                </tr>
                                <tr>
                                    <th className={thClassName + ' text-center'} colSpan={1}>
                                        {t('participantOfCommune')}
                                    </th>
                                    <th className={thClassName + ' text-center'} colSpan={1}>
                                        {t('participantOfStudent')}
                                    </th>
                                    <th className={thClassName + ' text-center'} colSpan={1}>
                                        {t('participantOfTeamLeader')}
                                    </th>
                                    <th className={thClassName + ' text-center'} colSpan={1}>
                                        {t('participantOfFemale')}
                                    </th>
                                    <th className={thClassName + ' text-center'} colSpan={1}>
                                        {t('participantOfYouthUnion')}
                                    </th>
                                    <th className={thClassName + ' text-center'} colSpan={1}>
                                        {t('participantOfOther')}
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <Form.List name="reportDetails">
                                    {(fields, { add, remove }) => (
                                        <>
                                            {fields.map(({ key, name, ...restField }, index) => (
                                                <tr className="even:bg-gray-50 grid-form" key={key}>
                                                    {/* <td className="text-center">
                                                        <span>{index + 1}</span>
                                                    </td> */}
                                                    <td>
                                                        <Form.Item {...restField} name={[name, "communeName"]} noStyle
                                                            rules={[ValidateUtils.required]}>
                                                            <Input disabled></Input>
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, "numberOfCommunes"]} noStyle
                                                            rules={[ValidateUtils.required]}>
                                                            <Input disabled></Input>
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, "numberOfParticipants"]}
                                                            noStyle rules={[ValidateUtils.required]}>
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
                                                        <Form.Item {...restField} name={[name, 'participantOfCommune']}>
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
                                                        <Form.Item {...restField} name={[name, 'participantOfStudent']}>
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
                                                        <Form.Item {...restField} name={[name, 'participantOfTeamLeader']}>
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
                                                        <Form.Item {...restField} name={[name, 'participantOfFemale']}>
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
                                                        <Form.Item {...restField} name={[name, 'participantOfYouthUnion']}>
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
                                                        <Form.Item {...restField} name={[name, 'participantOfOther']}>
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
                                                        <Form.Item {...restField} name={[name, 'numberOfNonParticipants']}>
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
                                                        <Form.Item {...restField}
                                                            name={[name, 'numberParticipatingHouseholds']}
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
                                                        <Form.Item {...restField} name={[name, 'budget']}
                                                            rules={[ValidateUtils.required]}>
                                                            {/* <TextArea maxLength={255}></TextArea> */}
                                                            <OrdSelect
                                                                datasource={{
                                                                    data: [
                                                                        { value: 'E-Dengue', label: 'E-Dengue'},
                                                                        { value: 'Khác', label: 'Khác'},
                                                                    ]
                                                                }}
                                                                allowClear
                                                            />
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
        ),
    }, {
        key: '2',
        label: t('cd2Title'),
        children: (
            <Row gutter={18}>
                <ColSpanResponsive span={24}>
                    <div className="max-h-[400px] border border-gray-200 aggregate-case-table ">
                        <table className="min-w-full">
                            <thead className="ant-table-thead">
                                <tr>
                                    <th className={thClassName + ' w-[60px] text-center'} rowSpan={2}>
                                        {t('sttRow')}
                                    </th>
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                        {t('region')} <span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                        {t('cd2Household')}<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                        {t('cd2HouseholdMoved')}<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' text-center'} rowSpan={2}>
                                        {t('cd2Banner')}
                                    </th>
                                    <th className={thClassName + ' text-center'} rowSpan={2}>
                                        {t('cd2Flyer')}
                                    </th>
                                    <th className={thClassName + ' text-center'} rowSpan={2}>
                                        {t('cd2Commitment')}
                                    </th>
                                    <th className={thClassName + ' text-center'} rowSpan={2}>
                                        {t('cd2WaterHold')}<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' text-center'} rowSpan={2}>
                                        {t('cd2WaterHoldHaveLarvae')}<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[120px] text-center'} colSpan={5}>
                                        {t('cd2WaterHoldChecked')}
                                    </th>
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                        {t('cd2ChemicalSpraying')}<span className={"red"}> *</span>
                                    </th>
                                </tr>
                                <tr>
                                    <th className={thClassName + ' text-center'}>
                                        {t('cd2UseFish')}<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' text-center'}>
                                        {t('cd2Washing')}<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' text-center'}>
                                        {t('cd2UseCover')}<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' text-center'}>
                                        {t('cd2TrashCollection')}<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' text-center'}>
                                        {t('cd2UseOther')}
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
                                                        <Form.Item {...restField} name={[name, "communeName"]} noStyle
                                                            rules={[ValidateUtils.required]}>
                                                            <Input disabled></Input>
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, "cd2Household"]}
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
                                                        <Form.Item {...restField} name={[name, "cd2HouseholdMoved"]}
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
                                                        <Form.Item {...restField} name={[name, 'cd2Banner']}>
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
                                                        <Form.Item {...restField} name={[name, 'cd2Flyer']}>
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
                                                        <Form.Item {...restField} name={[name, 'cd2Commitment']}>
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
                                                        <Form.Item {...restField} name={[name, 'cd2WaterHold']} rules={[ValidateUtils.required]}>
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
                                                        <Form.Item {...restField} name={[name, 'cd2WaterHoldHaveLarvae']} rules={[ValidateUtils.required]}>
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
                                                        <Form.Item {...restField} name={[name, 'cd2UseFish']} rules={[ValidateUtils.required]}>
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
                                                        <Form.Item {...restField} name={[name, 'cd2Washing']} rules={[ValidateUtils.required]}>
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
                                                        <Form.Item {...restField}
                                                            name={[name, 'cd2UseCover']}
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
                                                        <Form.Item {...restField}
                                                            name={[name, 'cd2TrashCollection']}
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
                                                        <Form.Item {...restField}
                                                            name={[name, 'cd2UseOther']}>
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
                                                        <Form.Item {...restField}
                                                            name={[name, 'cd2ChemicalSpraying']}
                                                            rules={[ValidateUtils.required]}>
                                                            <OrdSelect
                                                                datasource={larvaeCampaignYesNoOptions}
                                                                allowClear
                                                            />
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
            </Row>),
        forceRender: true
    }, {
        key: '3',
        label: t('cd3Title'),
        children: (
            <Row gutter={18}>
                <ColSpanResponsive span={24}>
                    <div className="max-h-[400px] border border-gray-200 aggregate-case-table ">
                        <table className="min-w-full">
                            <thead className="ant-table-thead">
                                <tr>
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                        {t('cd3region')} <span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                        {t('cd3InvestigationDate')} <span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                        {t('cd3InvestigationHouseHold')} <span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' text-center'} colSpan={3}>
                                        {t('cd3Before')}
                                    </th>
                                    <th className={thClassName + ' text-center'} colSpan={3}>
                                        {t('cd3After')}
                                    </th>
                                    <th className={thClassName + ' w-[120px] text-center'} rowSpan={2}>
                                        {t('cd3InvestigationLevel')}
                                    </th>
                                </tr>
                                <tr>
                                    <th className={thClassName + ' w-[60px] text-center'} >
                                        BI<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[60px] text-center'} >
                                        CI<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[60px] text-center'} >
                                        HI<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[60px] text-center'} >
                                        BI<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[60px] text-center'} >
                                        CI<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[60px] text-center'} >
                                        HI<span className={"red"}> *</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <Form.List name="reportDetails">
                                    {(fields, { add, remove }) => (
                                        <>
                                            {fields.map(({ key, name, ...restField }, index) => (
                                                <tr className="even:bg-gray-50 grid-form" key={key}>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, "communeName"]} noStyle
                                                            rules={[ValidateUtils.required]}>
                                                            <Input disabled></Input>
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, "cd3InvestigationDate"]}
                                                            rules={[ValidateUtils.required]}>
                                                            <OrdDateInput disabledDate={(current) => DateUtil.disableBefore(current, current)} />
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, "cd3InvestigationHouseHold"]}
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
                                                        <Form.Item {...restField} name={[name, 'cd3BeforeBi']} rules={[ValidateUtils.required]}>
                                                            <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                min={0}
                                                                step={1}
                                                                max={9999999}
                                                                maxLength={8}
                                                                precision={2}
                                                                style={{ width: '100%' }} />
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, 'cd3BeforeCi']} rules={[ValidateUtils.required]}>
                                                            <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                min={0}
                                                                step={1}
                                                                max={9999999}
                                                                maxLength={8}
                                                                precision={2}
                                                                style={{ width: '100%' }} />
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, 'cd3BeforeHi']} rules={[ValidateUtils.required]}>
                                                            <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                min={0}
                                                                step={1}
                                                                max={9999999}
                                                                maxLength={8}
                                                                precision={2}
                                                                style={{ width: '100%' }} />
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, 'cd3AfterBi']} rules={[ValidateUtils.required]}>
                                                            <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                min={0}
                                                                step={1}
                                                                max={9999999}
                                                                maxLength={8}
                                                                precision={2}
                                                                style={{ width: '100%' }} />
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, 'cd3AfterCi']} rules={[ValidateUtils.required]}>
                                                            <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                min={0}
                                                                step={1}
                                                                max={9999999}
                                                                maxLength={8}
                                                                precision={2}
                                                                style={{ width: '100%' }} />
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, 'cd3AfterHi']} rules={[ValidateUtils.required]}>
                                                            <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                min={0}
                                                                step={1}
                                                                max={9999999}
                                                                maxLength={8}
                                                                precision={2}
                                                                style={{ width: '100%' }} />
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, 'cd3InvestigationLevel']} >
                                                            <OrdSelect
                                                                datasource={larvaeCampaignLevelOptions}
                                                                allowClear
                                                            />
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
        ),
        forceRender: true
    }];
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
        <Tabs items={items} className="tab-larvae-create-update" />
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
