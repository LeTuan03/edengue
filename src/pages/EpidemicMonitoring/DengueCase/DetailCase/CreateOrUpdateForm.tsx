import { useTranslation } from "react-i18next";
import { useStore } from "@ord-store/index";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Checkbox, Form, Input, InputNumber, Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import React, { useEffect, useState } from "react";
import Tabs from "antd/lib/tabs";
import TabPane from "antd/es/tabs/TabPane";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import OrdRadio from "@ord-components/forms/select/OrdRadio";
import { useSelectGender } from "@ord-components/forms/select/selectDataSource/useSelectGender";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import TextArea from "antd/es/input/TextArea";
import OpenLayersMap from "@ord-components/map/map";
import Utils from "@ord-core/utils/utils";
import { Coordinate } from "ol/coordinate";
import { fromLonLat } from "ol/proj";
import { useSelectHamlet } from "@ord-components/forms/select/selectDataSource/useSelectHamlet";
import {
    userSelectSystemDictionaryByType
} from "@ord-components/forms/select/selectDataSource/userSystemDictionaryByType";
import { DictionaryTypeEnum } from "@api/my-shop/index.defs";
import DateUtil from "@ord-core/utils/date.util";
import { useSelectSampleResult } from "@ord-components/forms/select/selectDataSource/useSelectSampleResult";
import { useSelectCaseType } from "@ord-components/forms/select/selectDataSource/useSelectCaseType";
import { observer } from "mobx-react-lite";

export const DetailCaseCreateOrUpdateForm = observer(() => {
    const { t } = useTranslation('detail-case');

    const { detailCaseStore: mainStore } = useStore();
    const { wardStore: communeStore } = useStore();
    const { mode } = mainStore.createOrUpdateModal;
    const form = Form.useFormInstance();
    const [defaultPosition, setDefaultPosition] = useState<number[]>([]);
    const [geoJsonCommune, setGeoJsonCommune] = useState<any>();
    const { sessionStore } = useStore();

    const diseaseStartDate = Form.useWatch('diseaseStartDate', form);
    const hospitalizationDate = Form.useWatch('hospitalizationDate', form);
    const isDeath = Form.useWatch('isDeath', form);
    const hasSample = Form.useWatch('hasSampleCollected', form);

    const setPosition = (coordinates: Coordinate) => {
        if (!Utils.isNullOrEmpty(coordinates)) {
            const geometry = {
                type: "Point",
                coordinates: coordinates
            };

            form.setFieldsValue({
                geometry: geometry
            });

            setGeoJsonCommune({
                type: "Feature",
                geometry: {
                    type: "Point",
                    coordinates: fromLonLat(coordinates)
                },
                longitude: coordinates[0],
                latitude: coordinates[1]
            })

            setDefaultPosition(coordinates);
        }
    }

    const setPermanentProvinceState = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                permanentAddress: {
                    provinceId: data.id,
                    provinceName: data?.fullName,
                    provinceCode: data?.code,
                    // districtId: null,
                    // districtCode: null,
                    // districtName: null,
                    communeId: null,
                    communeCode: null,
                    communeName: null,
                }
            });
        } else {
            form.setFieldsValue({
                permanentAddress: {
                    provinceId: '',
                    provinceName: '',
                    provinceCode: '',
                    // districtId: null,
                    // districtCode: null,
                    // districtName: null,
                    communeId: null,
                    communeCode: null,
                    communeName: null,
                }
            });
        }
    }

    // const permanentAddressDistrictOptions = useSelectDistrict(Form.useWatch(["permanentAddress", "provinceCode"], form));
    const changeBirthday = (value: Date | null) => {
        if (Utils.isNotNull(value)) {
            form.setFieldsValue({
                age: Utils.getAge(value)
            });
        }
    }

    const disableDate = (current: any) => {
        return Utils.disableDate(current);
    }
    // const setPermanentDistrictState = (code: string, value: any) => {
    //     let data = JSON.parse(JSON.stringify(value?.data ?? {}));
    //     if (data) {
    //         form.setFieldsValue({
    //             permanentAddress: {
    //                 // districtId: data.id,
    //                 // districtName: data?.fullName,
    //                 // districtCode: data?.code,
    //                 communeId: null,
    //                 communeCode: null,
    //                 communeName: null,
    //             }
    //         });
    //     } else {
    //         form.setFieldsValue({
    //             permanentAddress: {
    //                 // districtId: '',
    //                 // districtName: '',
    //                 // districtCode: '',
    //                 communeId: null,
    //                 communeCode: null,
    //                 communeName: null,
    //             }
    //         });
    //     }
    // }

    const permanentAddressCommuneOptions = useSelectWard(Form.useWatch(["permanentAddress", "provinceCode"], form));
    const setPermanentCommuneState = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                permanentAddress: {
                    communeId: data.id,
                    communeName: data?.fullName,
                    communeCode: data?.code,
                    hamletId: '',
                    hamletCode: '',
                    hamletName: ''
                }
            });

            getDefaultPosition(data.id);
        } else {
            form.setFieldsValue({
                permanentAddress: {
                    communeId: '',
                    communeCode: '',
                    communeName: '',
                    hamletId: '',
                    hamletCode: '',
                    hamletName: ''
                }
            });
        }
    }

    const permanentAddressHamletOptions = useSelectHamlet(Form.useWatch(["permanentAddress", "communeCode"], form));
    const setPermanentHamletState = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                permanentAddress: {
                    hamletId: data.id,
                    hamletName: data?.fullName,
                    hamletCode: data?.code
                }
            });
        } else {
            form.setFieldsValue({
                permanentAddress: {
                    hamletId: '',
                    hamletCode: '',
                    hamletName: ''
                }
            });
        }
    }

    const setHouseholdRegistrationProvinceState = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                householdRegistrationAddress: {
                    provinceId: data.id,
                    provinceName: data?.name,
                    provinceCode: data?.code,
                    // districtId: null,
                    // districtCode: null,
                    // districtName: null,
                    communeId: null,
                    communeCode: null,
                    communeName: null,
                }
            });
        } else {
            form.setFieldsValue({
                householdRegistrationAddress: {
                    provinceId: '',
                    provinceName: '',
                    provinceCode: '',
                    // districtId: null,
                    // districtCode: null,
                    // districtName: null,
                    communeId: null,
                    communeCode: null,
                    communeName: null,
                }
            });
        }
    }


    // const permanentRegistrationDistrictOptions = useSelectDistrict(Form.useWatch(["householdRegistrationAddress", "provinceCode"], form));
    // const setHouseholdRegistrationDistrictState = (code: string, value: any) => {
    //     let data = JSON.parse(JSON.stringify(value?.data ?? {}));
    //     if (data) {
    //         form.setFieldsValue({
    //             householdRegistrationAddress: {
    //                 districtId: data.id,
    //                 districtName: data?.fullName,
    //                 districtCode: data?.code,
    //                 communeId: null,
    //                 communeCode: null,
    //                 communeName: null,
    //             }
    //         });
    //     } else {
    //         form.setFieldsValue({
    //             householdRegistrationAddress: {
    //                 districtCode: '',
    //                 districtName: '',
    //                 districtId: '',
    //                 communeId: null,
    //                 communeCode: null,
    //                 communeName: null,
    //             }
    //         });
    //     }
    // }

    const permanentRegistrationCommuneOptions = useSelectWard(Form.useWatch(["householdRegistrationAddress", "provinceCode"], form));
    const setHouseholdRegistrationCommuneState = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                householdRegistrationAddress: {
                    communeId: data.id,
                    communeName: data?.fullName,
                    communeCode: data?.code,
                    hamletId: null,
                    hamletCode: null,
                    hamletName: null
                }
            });
        } else {
            form.setFieldsValue({
                householdRegistrationAddress: {
                    communeId: '',
                    communeCode: '',
                    communeName: '',
                    hamletId: null,
                    hamletCode: null,
                    hamletName: null
                }
            });
        }
    }

    const permanentRegistrationHamletOptions = useSelectHamlet(Form.useWatch(["householdRegistrationAddress", "communeCode"], form));
    const setHouseholdRegistrationHamletState = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                householdRegistrationAddress: {
                    hamletId: data.id,
                    hamletName: data?.fullName,
                    hamletCode: data?.code
                }
            });

        } else {
            form.setFieldsValue({
                householdRegistrationAddress: {
                    hamletId: '',
                    hamletCode: '',
                    hamletName: ''
                }
            });
        }
    }

    const changeIsExploited = (e: any) => {
        if (e.target.checked) {
            form.setFieldsValue({
                householdRegistrationAddress: {
                    houseNumber: form.getFieldValue("permanentAddress").houseNumber || null,
                    provinceId: form.getFieldValue("permanentAddress").provinceId || null,
                    provinceName: form.getFieldValue("permanentAddress").provinceName || null,
                    provinceCode: form.getFieldValue("permanentAddress").provinceCode || null,
                    // districtId: form.getFieldValue("permanentAddress").districtId || null,
                    // districtCode: form.getFieldValue("permanentAddress").districtCode || null,
                    // districtName: form.getFieldValue("permanentAddress").districtName || null,
                    communeId: form.getFieldValue("permanentAddress").communeId || null,
                    communeCode: form.getFieldValue("permanentAddress").communeCode || null,
                    communeName: form.getFieldValue("permanentAddress").communeName || null,
                    hamletId: form.getFieldValue("permanentAddress").hamletId || null,
                    hamletCode: form.getFieldValue("permanentAddress").hamletCode || null,
                    hamletName: form.getFieldValue("permanentAddress").hamletName || null,
                }
            });
        }
    };

    const getDefaultPosition = (communeId?: string) => {
        if (Utils.isNotNull(communeId)) {
            communeStore.apiService().getById({ id: communeId || '' }).then((res) => {
                if (!Utils.isNullOrEmpty(res)) {
                    if ((res.longitude || 0) > 0 && (res.latitude || 0) > 0) {
                        setDefaultPosition([res.longitude || 0, res.latitude || 0])
                    }
                }
            })
        }
    }

    const currentStatusOptions = userSelectSystemDictionaryByType(DictionaryTypeEnum.DETAIL_CASE_CURRENT_STATUS);
    const changeCurrentStatus = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                currentStatus: data.id,
                currentStatusName: data?.name,
            });
        } else {
            form.setFieldsValue({
                currentStatus: '',
                currentStatusName: ''
            });
        }
    }

    const jobOptions = userSelectSystemDictionaryByType(DictionaryTypeEnum.JOB);
    const changeJobId = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                jobId: data.id,
                jobName: data?.name,
            });

        } else {
            form.setFieldsValue({
                jobId: '',
                jobName: ''
            });
        }
    }

    const ethnicOptions = userSelectSystemDictionaryByType(DictionaryTypeEnum.ETHNIC);
    const changeEthnicId = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                ethnicId: data.id,
                ethnicName: data?.name,
            });
        } else {
            form.setFieldsValue({
                ethnicId: '',
                ethnicName: ''
            });
        }
    }

    const hospitalAdmissionDiagnosisOptions = userSelectSystemDictionaryByType(DictionaryTypeEnum.HOSPITAL_ADMISSION_DIAGNOSIS);
    const changeHospitalAdmissionDiagnosis = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                hospitalAdmissionDiagnosis: data.id,
                hospitalAdmissionDiagnosisName: data?.name,
            });
        } else {
            form.setFieldsValue({
                hospitalAdmissionDiagnosis: '',
                hospitalAdmissionDiagnosisName: ''
            });
        }
    }

    const hospitalDischargeDiagnosisOptions = userSelectSystemDictionaryByType(DictionaryTypeEnum.HOSPITAL_DISCHARGE_DIAGNOSIS);
    const changeHospitalDischargeDiagnosis = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                hospitalDischargeDiagnosis: data.id,
                hospitalDischargeDiagnosisName: data?.name,
            });
        } else {
            form.setFieldsValue({
                hospitalDischargeDiagnosis: '',
                hospitalDischargeDiagnosisName: ''
            });
        }
    }

    const diagnosisCategoryOptions = userSelectSystemDictionaryByType(DictionaryTypeEnum.DIAGNOSIS_CATEGORY);
    const changeDiagnosisCategory = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                diagnosisCategory: data.id,
                diagnosisCategoryName: data?.name,
            });
        } else {
            form.setFieldsValue({
                diagnosisCategory: '',
                diagnosisCategoryName: ''
            });
        }
    }

    const sampleResultOptions = useSelectSampleResult();
    const caseTypeOptions = useSelectCaseType();
    const vaccineTypeOptions = userSelectSystemDictionaryByType(DictionaryTypeEnum.DETAIL_CASE_VACCINE_TYPE);
    const changeVaccineType = (code: string, value: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                vaccineType: data.id,
                vaccineTypeName: data?.name,
            });
        } else {
            form.setFieldsValue({
                vaccineType: '',
                vaccineTypeName: ''
            });
        }
    }
    const onChangeDeath = (value: any) => {
        if (!value.target?.checked) {
            form.setFieldsValue({
                deathDate: null,
            });
        }
    }

    useEffect(() => {
        const user = sessionStore.appSession.user;
        if (Utils.isNullOrEmpty(form.getFieldValue('id'))) {
            form.setFieldsValue({
                reporter: user?.fullName || user?.name,
                reporterPhoneNumber: user?.phoneNumber,
                reportEmail: user?.email,
                organization: user?.organization,
                permanentAddress: {
                    provinceId: user?.provinceId,
                    provinceName: user?.provinceName,
                    provinceCode: user?.provinceCode,
                    // districtId: user?.districtId,
                    // districtCode: user?.districtCode,
                    // districtName: user?.districtName,
                    communeId: user?.communeId,
                    communeCode: user?.communeCode,
                    communeName: user?.communeName,
                }
            });
        }
    }, [sessionStore]);

    useEffect(() => {
        if (Utils.isNullOrEmpty(form.getFieldValue('id'))) {
            getDefaultPosition(sessionStore.appSession.user?.communeId);
        } else {
            if (Utils.isNotNull(form.getFieldValue('geometry')?.coordinates)) {
                setGeoJsonCommune({
                    type: "Feature",
                    geometry: {
                        type: "Point",
                        coordinates: fromLonLat(form.getFieldValue('geometry')?.coordinates)
                    }
                })

                if (Utils.isNotNull(form.getFieldValue('geometry'))) {
                    setDefaultPosition(form.getFieldValue('geometry')?.coordinates);
                }
            }
        }
    }, [mode]);

    useEffect(() => {
        if (hasSample === false) {
            form.setFieldsValue({
                sampleResult: null,
            });
        }
    }, [hasSample]);

    useEffect(() => {
        if (isDeath === false) {
            form.setFieldsValue({
                deathDate: null,
            });
        }
    }, [isDeath]);

    useEffect(() => {
        mainStore.setActiveTab('1');
    }, []);

    // @ts-ignore
    return (<>
        <Tabs defaultActiveKey="1" activeKey={mainStore.activeTab}
            onChange={(key) => mainStore.setActiveTab(key)}>
            <TabPane tab={t('information')} key="1" forceRender>
                <Row gutter={16}>
                    <ColSpanResponsive span={12}>
                        <FloatLabel required={true} label={t('fullName')}>
                            <Form.Item name='fullName'
                                rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                                <Input allowClear />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={6}>
                        <FloatLabel required={true} label={t('birthday')}>
                            <Form.Item name='birthday'
                                rules={[ValidateUtils.required]}>
                                <OrdDateInput onChange={changeBirthday}
                                    disabledDate={(current) => disableDate(current)} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={6}>
                        <FloatLabel label={t('age')}>
                            <Form.Item name='age'>
                                <InputNumber min={0} max={150} disabled={true} style={{ width: '100%' }} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel required={true} label={t('jobId')}>
                            <Form.Item name='jobId' rules={[ValidateUtils.required]}>
                                <OrdSelect allowClear={true} datasource={jobOptions}
                                    onChange={changeJobId}
                                ></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('addressWork')}>
                            <Form.Item name='addressWork' rules={[ValidateUtils.maxLength(255)]}>
                                <Input allowClear />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel required={true} label={t('ethnicId')}>
                            <Form.Item name='ethnicId' rules={[ValidateUtils.required]}>
                                <OrdSelect allowClear={true} datasource={ethnicOptions}
                                    onChange={changeEthnicId}></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('gender')}>
                            <Form.Item name='gender'>
                                <OrdRadio datasource={useSelectGender()}></OrdRadio>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('idCardNumber')}>
                            <Form.Item name='idCardNumber'
                                rules={[ValidateUtils.maxLength(12), ValidateUtils.cccd]}>
                                <Input />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('phoneNumber')}>
                            <Form.Item name='phoneNumber'
                                rules={[ValidateUtils.maxLength(11), ValidateUtils.phoneNumberVietNam]}>
                                <Input />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    {/* <ColSpanResponsive span={24}>
                        <Form.Item name='isExploited'>
                            <Checkbox>{t('Không khai thác')}</Checkbox>
                        </Form.Item>
                    </ColSpanResponsive> */}
                    <ColSpanResponsive span={24}>
                        <span>{t('permanentAddress')}</span>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel required={true} label={t('houseNumber')}>
                            <Form.Item name={['permanentAddress', 'houseNumber']}
                                rules={[ValidateUtils.maxLength(255), ValidateUtils.required]}>
                                <Input allowClear />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel required={true} label={t('Province')}>
                            <Form.Item name={['permanentAddress', 'provinceCode']}
                                rules={[ValidateUtils.required]}>
                                <OrdSelect allowClear={true} onChange={setPermanentProvinceState}
                                    datasource={useSelectProvince('')} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    {/*<ColSpanResponsive span={12}>*/}
                    {/*    <FloatLabel required={true} label={t('District')}>*/}
                    {/*        <Form.Item name={['permanentAddress', 'districtCode']}*/}
                    {/*                   rules={[ValidateUtils.required]}>*/}
                    {/*            <OrdSelect*/}
                    {/*                datasource={permanentAddressDistrictOptions}*/}
                    {/*                onChange={setPermanentDistrictState}*/}
                    {/*                allowClear*/}
                    {/*            />*/}
                    {/*        </Form.Item>*/}
                    {/*    </FloatLabel>*/}
                    {/*</ColSpanResponsive>*/}
                    <ColSpanResponsive span={12}>
                        <FloatLabel required={true} label={t('Commune')}>
                            <Form.Item name={['permanentAddress', 'communeCode']}
                                rules={[ValidateUtils.required]}>
                                <OrdSelect
                                    datasource={permanentAddressCommuneOptions}
                                    onChange={setPermanentCommuneState}
                                    allowClear
                                />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('Hamlet')} required={true}>
                            <Form.Item name={['permanentAddress', 'hamletCode']} rules={[ValidateUtils.required]}>
                                <OrdSelect
                                    datasource={permanentAddressHamletOptions}
                                    onChange={setPermanentHamletState}
                                    allowClear
                                />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={24}>
                        <Form.Item name='isExploited'>
                            <Checkbox
                                onChange={changeIsExploited}>{t('isExploited')}</Checkbox>
                        </Form.Item>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={24}>
                        <span>{t('householdRegistrationAddress')}</span>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('houseNumber')}>
                            <Form.Item name={['householdRegistrationAddress', 'houseNumber']}
                                rules={[ValidateUtils.maxLength(255)]}>
                                <Input allowClear />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('Province')}>
                            <Form.Item name={['householdRegistrationAddress', 'provinceCode']}>
                                <OrdSelect allowClear={true} onChange={setHouseholdRegistrationProvinceState}
                                    datasource={useSelectProvince('')} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    {/*<ColSpanResponsive span={12}>*/}
                    {/*    <FloatLabel label={t('District')}>*/}
                    {/*        <Form.Item name={['householdRegistrationAddress', 'districtCode']}>*/}
                    {/*            <OrdSelect*/}
                    {/*                datasource={permanentRegistrationDistrictOptions}*/}
                    {/*                onChange={setHouseholdRegistrationDistrictState}*/}
                    {/*                allowClear*/}
                    {/*            />*/}
                    {/*        </Form.Item>*/}
                    {/*    </FloatLabel>*/}
                    {/*</ColSpanResponsive>*/}
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('Commune')}>
                            <Form.Item name={['householdRegistrationAddress', 'communeCode']}>
                                <OrdSelect
                                    datasource={permanentRegistrationCommuneOptions}
                                    onChange={setHouseholdRegistrationCommuneState}
                                    allowClear
                                />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('Hamlet')}>
                            <Form.Item name={['householdRegistrationAddress', 'hamletCode']}>
                                <OrdSelect
                                    datasource={permanentRegistrationHamletOptions}
                                    onChange={setHouseholdRegistrationHamletState}
                                    allowClear
                                />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                </Row>
            </TabPane>
            <TabPane tab={t('diagnosis')} key="2" forceRender>
                <Row gutter={16}>
                    <ColSpanResponsive span={8}>
                        <FloatLabel label={t('hospitalAdmissionDiagnosis')}>
                            <Form.Item name='hospitalAdmissionDiagnosis'
                                rules={[ValidateUtils.maxLength(50)]}>
                                <OrdSelect allowClear={true} datasource={hospitalAdmissionDiagnosisOptions}
                                    onChange={changeHospitalAdmissionDiagnosis}></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={8}>
                        <FloatLabel label={t('caseType')}>
                            <Form.Item name='caseType'>
                                <OrdSelect allowClear={true} datasource={caseTypeOptions}></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={8}>
                        <FloatLabel label={t('hospitalDischargeDiagnosis')}>
                            <Form.Item name='hospitalDischargeDiagnosis'
                                rules={[ValidateUtils.maxLength(50)]}>
                                <OrdSelect allowClear={true} datasource={hospitalDischargeDiagnosisOptions}
                                    onChange={changeHospitalDischargeDiagnosis}></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={6}>
                        <FloatLabel label={t('currentStatus')}>
                            <Form.Item name='currentStatus'
                                rules={[ValidateUtils.maxLength(50)]}>
                                <OrdSelect allowClear={true} datasource={currentStatusOptions}
                                    onChange={changeCurrentStatus}></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={6}>
                        <FloatLabel label={t('diseaseStartDate')}>
                            <Form.Item name='diseaseStartDate'>
                                <OrdDateInput
                                    disabledDate={(current) => disableDate(current)} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={6}>
                        <FloatLabel label={t('hospitalizationDate')}>
                            <Form.Item name='hospitalizationDate'>
                                <OrdDateInput
                                    disabledDate={(current) => disableDate(current) || DateUtil.disableBefore(current, diseaseStartDate)} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={6}>
                        <FloatLabel label={t('hospitalExitDate')}>
                            <Form.Item name='hospitalExitDate'>
                                <OrdDateInput
                                    disabledDate={(current) => disableDate(current) || DateUtil.disableBefore(current, diseaseStartDate) || DateUtil.disableBefore(current, hospitalizationDate)} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={6}>
                        <FloatLabel>
                            <Form.Item name='isDeath' valuePropName="checked">
                                <Checkbox onChange={onChangeDeath}>{t('isDeath')}</Checkbox>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={6}>
                        <FloatLabel label={t('deathDate')}>
                            <Form.Item name='deathDate'>
                                <OrdDateInput disabled={!isDeath}
                                    disabledDate={(current) => disableDate(current) || DateUtil.disableBefore(current, diseaseStartDate) || DateUtil.disableBefore(current, hospitalizationDate)} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('vaccineType')}>
                            <Form.Item name='vaccineType'>
                                <OrdSelect allowClear={true} datasource={vaccineTypeOptions}
                                    onChange={changeVaccineType}></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={6}>
                        <FloatLabel required={true} label={t('diagnosisCategory')}>
                            <Form.Item name='diagnosisCategory' rules={[ValidateUtils.required]}>
                                <OrdSelect allowClear={true} datasource={diagnosisCategoryOptions}
                                    onChange={changeDiagnosisCategory}></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={6}>
                        <FloatLabel label={t('hasSampleCollected')}>
                            <Form.Item name='hasSampleCollected'>
                                <OrdRadio datasource={{
                                    data: [
                                        { value: true, label: t('yesOption') },
                                        {
                                            value: false,
                                            label: t('no')
                                        }]
                                }}></OrdRadio>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('sampleResult')}>
                            <Form.Item name='sampleResult'>
                                <OrdSelect allowClear={true} datasource={sampleResultOptions}
                                    disabled={!hasSample}></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('comorbidity')}>
                            <Form.Item name='comorbidity'
                                rules={[ValidateUtils.maxLength(255)]}>
                                <Input allowClear />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('complicationDiagnosis')}>
                            <Form.Item name='complicationDiagnosis'
                                rules={[ValidateUtils.maxLength(255)]}>
                                <Input allowClear />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('healthcareHospital')}>
                            <Form.Item name='healthcareHospital'
                                rules={[ValidateUtils.maxLength(255)]}>
                                <Input allowClear />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('reportingHospital')}>
                            <Form.Item name='reportingHospital'
                                rules={[ValidateUtils.maxLength(255)]}>
                                <Input allowClear />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('epidemiologicalHistory')}>
                            <Form.Item name='epidemiologicalHistory'
                                rules={[ValidateUtils.maxLength(512)]}>
                                <TextArea></TextArea>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('notes')}>
                            <Form.Item name='note'
                                rules={[ValidateUtils.maxLength(512)]}>
                                <TextArea></TextArea>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                </Row>
            </TabPane >
            <TabPane key="3" tab={t('report')} forceRender>
                <Row gutter={16}>
                    <ColSpanResponsive span={12}>
                        <FloatLabel required={true} label={t('reporter')}>
                            <Form.Item required={true} name='reporter'
                                rules={[ValidateUtils.maxLength(255), ValidateUtils.required]}>
                                <Input allowClear />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel required={true} label={t('reporterPhoneNumber')}>
                            <Form.Item name='reporterPhoneNumber'
                                rules={[ValidateUtils.maxLength(11), ValidateUtils.required, ValidateUtils.phoneNumberVietNam]}>
                                <Input />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel label={t('reportEmail')}>
                            <Form.Item name='reportEmail'
                                rules={[ValidateUtils.maxLength(255), ValidateUtils.email]}>
                                <Input />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel required={true} label={t('organization')}>
                            <Form.Item required={true} name='organization'
                                rules={[ValidateUtils.maxLength(255), ValidateUtils.required]}>
                                <Input />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={24}>
                        <div>
                            <OpenLayersMap onPointSelect={setPosition} zoom={16} defaultCenter={defaultPosition}
                                geoJsonPointData={geoJsonCommune} />
                        </div>
                    </ColSpanResponsive>
                </Row>
            </TabPane>
        </Tabs>
        <Form.Item name={'longitude'} hidden />
        <Form.Item name={'latitude'} hidden /> 
        <Form.Item name={['permanentAddress', 'provinceId']} hidden>
            <Input />
        </Form.Item>
        <Form.Item name={['permanentAddress', 'provinceName']} hidden>
            <Input />
        </Form.Item>

        {/*<Form.Item name={['permanentAddress', 'districtId']} hidden>*/}
        {/*    <Input/>*/}
        {/*</Form.Item>*/}
        {/*<Form.Item name={['permanentAddress', 'districtName']} hidden>*/}
        {/*    <Input/>*/}
        {/*</Form.Item>*/}

        <Form.Item name={['permanentAddress', 'communeId']} hidden>
            <Input />
        </Form.Item>
        <Form.Item name={['permanentAddress', 'communeName']} hidden>
            <Input />
        </Form.Item>

        <Form.Item name={['permanentAddress', 'hamletId']} hidden>
            <Input />
        </Form.Item>
        <Form.Item name={['permanentAddress', 'hamletName']} hidden>
            <Input />
        </Form.Item>

        <Form.Item name={['householdRegistrationAddress', 'provinceId']} hidden>
            <Input />
        </Form.Item>
        <Form.Item name={['householdRegistrationAddress', 'provinceName']} hidden>
            <Input />
        </Form.Item>

        {/*<Form.Item name={['householdRegistrationAddress', 'districtId']} hidden>*/}
        {/*    <Input/>*/}
        {/*</Form.Item>*/}
        {/*<Form.Item name={['householdRegistrationAddress', 'districtName']} hidden>*/}
        {/*    <Input/>*/}
        {/*</Form.Item>*/}

        <Form.Item name={['householdRegistrationAddress', 'communeId']} hidden>
            <Input />
        </Form.Item>
        <Form.Item name={['householdRegistrationAddress', 'communeName']} hidden>
            <Input />
        </Form.Item>

        <Form.Item name={['householdRegistrationAddress', 'hamletId']} hidden>
            <Input />
        </Form.Item>
        <Form.Item name={['householdRegistrationAddress', 'hamletName']} hidden>
            <Input />
        </Form.Item>
        <Form.Item name={"geometry"} hidden>
            <Input />
        </Form.Item>

        <Form.Item name={"jobName"} hidden>
            <Input />
        </Form.Item>
        <Form.Item name={"ethnicName"} hidden>
            <Input />
        </Form.Item>

        <Form.Item name={"hospitalAdmissionDiagnosisName"} hidden>
            <Input />
        </Form.Item>

        <Form.Item name={"hospitalDischargeDiagnosisName"} hidden>
            <Input />
        </Form.Item>

        <Form.Item name={"currentStatusName"} hidden>
            <Input />
        </Form.Item>

        <Form.Item name={"diagnosisCategoryName"} hidden>
            <Input />
        </Form.Item>

        <Form.Item name={"vaccineTypeName"} hidden>
            <Input />
        </Form.Item>
    </>)
});
