import {useTranslation} from "react-i18next";
import {useStore} from "@ord-store/index";
import ValidateUtils from "@ord-core/utils/validate.utils";
import {Form, Input, InputNumber, Row} from "antd";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import React, {useEffect, useState} from "react";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import {useSelectProvince} from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import {useSelectDistrict} from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";
import Utils from "@ord-core/utils/utils";
import {CommuneDto, EnumReportCaseSummaryDtoLevel, UserTypeEnum} from "@api/my-shop/index.defs";
import './CreateOrUpdateForm.scss';
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import {CommuneApiResourceService} from "@api/my-shop/CommuneApiResourceService";

export const VectorAggregateCreateOrUpdateForm = () => {
    const thClassName = "py-2 px-1 border border-gray-200";
    const {t} = useTranslation('aggregate-infection-vector');
    const {reportVectorSummaryStore: mainStore} = useStore();
    const {mode} = mainStore.createOrUpdateModal;
    const form = Form.useFormInstance();
    
    const provinceSelect = useSelectProvince('');
    const {sessionStore} = useStore();
    const user = sessionStore.appSession.user;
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

    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);

    const communeId = Form.useWatch("communeId", form);
    useEffect(() => {
        const user = sessionStore.appSession.user;
        switch (user?.userType) {
            case UserTypeEnum.COMMUNE: {
                setDisableProvince(true);
                setDisableDistrict(true);
                setDisableCommune(true);

                form.setFieldsValue({
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,
                    provinceName: user?.provinceName,
                    // districtId: user?.districtId,
                    // districtCode: user?.districtCode,
                    // districtName: user?.districtName,
                    communeId: user?.communeId,
                    communeCode: user?.communeCode,
                    communeName: user?.communeName,
                    level: EnumReportCaseSummaryDtoLevel.COMMUNE
                });
                break;
            }
            case UserTypeEnum.DISTRICT: {
                setDisableProvince(true);
                setDisableDistrict(true);

                form.setFieldsValue({
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,
                    provinceName: user?.provinceName,
                    // districtId: user?.districtId,
                    // districtCode: user?.districtCode,
                    // districtName: user?.districtName,
                    level: EnumReportCaseSummaryDtoLevel.DISTRICT
                });
                break;
            }
            case UserTypeEnum.PROVINCE: {
                setDisableProvince(true);
                form.setFieldsValue({
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,
                    provinceName: user?.provinceName,
                    level: EnumReportCaseSummaryDtoLevel.PROVINCE
                });
                break;
            }
        }
        form.setFieldsValue({
            year: new Date().getFullYear(),
            typeReport: 'MONTH',
            month: new Date().getMonth() + 1
        });
        mainStore.initForm = { 
            provinceId: user?.provinceId,
            provinceCode: user?.provinceCode,
            provinceName: user?.provinceName,
            // districtId:user?.districtId,
            // districtCode: user?.districtCode,
            // districtName: user?.districtName,
            communeId: user?.communeId,
            communeCode:user?.communeCode,
            communeName: user?.communeName,}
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
                        communeName: x.name
                    }
                })
                form.setFieldsValue({
                    reportDetails: list
                })
                if (communeId == user?.communeId){
                    mainStore.initForm = { ...mainStore.initForm,reportDetails: list}
                }
            })
        }
    }, communeId);

    const disableDate = (current: any) => {
        return Utils.disableDate(current);
    }

    return (<>
            <Row gutter={16}>
                <Form.Item name='level' hidden/>
                <ColSpanResponsive span={6}>
                    <FloatLabel label={t('Province')} required={true}>
                        <Form.Item name={'provinceCode'} rules={[ValidateUtils.required]}>
                            <OrdSelect allowClear={true} onChange={setProvinceState}
                                       disabled={disableProvince || mode != "addNew"}
                                       datasource={provinceSelect}/>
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
                                <th className={thClassName + ' w-[60px] text-center'} rowSpan={3}>
                                    {t('sttRow')}
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'} rowSpan={3}>
                                {t('region')}
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'} rowSpan={3}>
                                {t('dateOfInvestigation')} <span className={"red"}> *</span>
                                </th>
                                <th className={thClassName + ' w-[120px] text-center'} rowSpan={3}>
                                {t('householdInvestigation')}<span className={"red"}> *</span>
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={8}>
                                {t('larvaeInfo')}
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={4}>
                                {t('mosquitoInfo')}
                                </th>
                            </tr>
                            <tr>
                                <th className={thClassName + ' text-center'} colSpan={2} title="BI càng cao → nguy cơ bùng phát dịch càng lớn">
                                {t('biInfo')}
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={2} title="Chỉ số nhà có lăng quăng (HI - House Index)">
                                {t('hiInfo')}
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={2} title="Tỷ lệ dụng cụ chứa nước có lăng quăng (CI - Container Index)">
                                {t('ciInfo')}
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={2} title="Mật độ lăng quăng (con/nhà). Trung bình số lăng quăng thu được trên mỗi nhà khảo sát.">
                                {t('lqInfo')}
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={2} title="Số muỗi bắt được trung bình trên mỗi nhà.">
                                {t('diInfo')}
                                </th>
                                <th className={thClassName + ' text-center'} colSpan={2} title="Chỉ số nhà có muỗi (HI - House Index). Tỷ lệ % nhà có muỗi trưởng thành.">
                                {t('hiMosquitoinfo')}
                                </th>
                            </tr>
                            <tr>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    Ae.aegypti
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    Ae.albo
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    Ae.aegypti
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    Ae.albo
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    Ae.aegypti
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    Ae.albo
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    Ae.aegypti
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    Ae.albo
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    Ae.aegypti
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    Ae.albo
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    Ae.aegypti
                                </th>
                                <th className={thClassName + ' w-[80px] text-center'}>
                                    Ae.albo
                                </th>
                            </tr>
                            </thead>
                            <tbody>
                            <Form.List name="reportDetails">
                                {(fields, {add, remove}) => (
                                    <>
                                        {fields.map(({key, name, ...restField}, index) => (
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
                                                    <FloatLabel>
                                                        <Form.Item {...restField} name={[name, "dateOfInvestigation"]}
                                                                   rules={[ValidateUtils.required]}
                                                                  >
                                                            <OrdDateInput
                                                                disabledDate={(current) => disableDate(current)}/>
                                                        </Form.Item>
                                                    </FloatLabel>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, "householdInvestigation"]}
                                                           
                                                               rules={[ValidateUtils.required, ValidateUtils.min(0), ValidateUtils.max(999999)]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                     min={0}
                                                                     step={1}
                                                                     max={9999999}
                                                                     maxLength={8}
                                                                     precision={0}
                                                                     style={{width: '100%'}}
                                                        />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'aegyptiBILarvae']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                     min={0}
                                                                     step={1}
                                                                     max={9999999}
                                                                     maxLength={8}
                                                                     style={{width: '100%'}}/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'alboBILarvae']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                     min={0}
                                                                     step={1}
                                                                     max={9999999}
                                                                     maxLength={8}
                                                                     style={{width: '100%'}}/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'aegyptiHILarvae']}
                                                               rules={[ValidateUtils.min(0), ValidateUtils.max(100)]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                     min={0}
                                                                     step={1}
                                                                     max={9999999}
                                                                     maxLength={8}
                                                                     style={{width: '100%'}}/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'alboHILarvae']}
                                                               rules={[ValidateUtils.min(0), ValidateUtils.max(100)]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                     min={0}
                                                                     step={1}
                                                                     max={9999999}
                                                                     maxLength={8}
                                                                     style={{width: '100%'}}/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'aegyptiCILarvae']}
                                                               rules={[ValidateUtils.min(0), ValidateUtils.max(100)]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                     min={0}
                                                                     step={1}
                                                                     max={9999999}
                                                                     maxLength={8}
                                                                     style={{width: '100%'}}/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'alboCILarvae']}
                                                               rules={[ValidateUtils.min(0), ValidateUtils.max(100)]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                     min={0}
                                                                     step={1}
                                                                     max={9999999}
                                                                     maxLength={8}
                                                                     style={{width: '100%'}}/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'aegyptiLQLarvae']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                     min={0}
                                                                     step={1}
                                                                     max={9999999}
                                                                     maxLength={8}
                                                                     style={{width: '100%'}}/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'alboLQLarvae']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                     min={0}
                                                                     step={1}
                                                                     max={9999999}
                                                                     maxLength={8}
                                                                     style={{width: '100%'}}/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'aegyptiDIMosquito']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                     min={0}
                                                                     step={1}
                                                                     max={9999999}
                                                                     maxLength={8}
                                                                     style={{width: '100%'}}/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'alboDIMosquito']}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                     min={0}
                                                                     step={1}
                                                                     max={9999999}
                                                                     maxLength={8}
                                                                     style={{width: '100%'}}/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'aegyptiHIMosquito']}
                                                               rules={[ValidateUtils.min(0), ValidateUtils.max(100)]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                     min={0}
                                                                     step={1}
                                                                     max={9999999}
                                                                     maxLength={8}
                                                                     style={{width: '100%'}}/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item {...restField} name={[name, 'alboHIMosquito']}
                                                               rules={[ValidateUtils.min(0), ValidateUtils.max(100)]}>
                                                        <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                     min={0}
                                                                     step={1}
                                                                     max={9999999}
                                                                     maxLength={8}
                                                                     style={{width: '100%'}}/>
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
                <Input/>
            </Form.Item>
            {/*<Form.Item name={'districtId'} hidden>*/}
            {/*    <Input/>*/}
            {/*</Form.Item>*/}
            <Form.Item name={'communeId'} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={'provinceName'} hidden/>
            {/*<Form.Item name={'districtName'} hidden/>*/}
            <Form.Item name={'communeName'} hidden/>
        </>
    )
}
