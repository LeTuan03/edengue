import * as React from 'react';
import {Form, Input, Row} from "antd";
import {observer} from "mobx-react-lite";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import {useTranslation} from "react-i18next";
import {useSelectProvince} from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import Utils from "@ord-core/utils/utils";
import {useSelectDistrict} from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import {useEffect, useState} from "react";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import Clock from "@ord-components/clock/clock";
import CardDashboard from "@ord-components/card-dashboard/card-dashboard";
import {
    ChartForecastTypeEnum
} from "@pages/EarlyForecastInformation/ForecastInformation/ForecastInformationMap";
import useUserValidation from "@ord-core/config/useUserValidation";
import {useStore} from "@ord-store/index";
import '../ForecastInformationVts/style-forecast-information.css';
import Tabs from 'antd/lib/tabs';
import TabPane from "antd/es/tabs/TabPane";
import InterventionMapWidget
    from "@pages/EarlyForecastInformation/ForecastInformationVts/intervention/InterventionMapWidget";
import RiskMapWidget from "@pages/EarlyForecastInformation/ForecastInformationVts/riskmap/RiskMapWidget";
import DenguePlotWidget from "@pages/EarlyForecastInformation/ForecastInformationVts/edplots/DenguePlotWidget";
import IncidenceMapWidget from "@pages/EarlyForecastInformation/ForecastInformationVts/incidence/IncidenceMapWidget";
import {useSelectRegion} from "@ord-components/forms/select/selectDataSource/useSelectRegion";
import {ForecastInformationApiResourceService} from "@api/my-shop/ForecastInformationApiResourceService";
import {CommuneDto, CommuneForecast, DistrictForecast, Prediction} from "@api/my-shop/index.defs";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";
import {CommuneApiResourceService} from "@api/my-shop/CommuneApiResourceService";

interface CardForecastInformation {
    addressHigh?: number;
    addressModerate?: number;
    addressLow?: number;
    predCases?: number;
}

const ForecastInformation = () => {
    const [form] = Form.useForm();
    const {t} = useTranslation(["forecast-information"]);
    const {t: tEnum} = useTranslation('enum');

    const provinceId = Form.useWatch("provinceId", form);
    const communeId = Form.useWatch("communeId", form);
    // const districtId = Form.useWatch("districtId", form);

    const regionOptions = useSelectRegion();
    const setRegionState = (code: string, value: any) => {
        Utils.setRegionState(code, value, form);
    }

    const provinceSelect = useSelectProvince(Form.useWatch("regionCode", form));
    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
        if (Utils.isNotNull(value?.data?.id)) {
        }
        getData();
    }

    // const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    // const setDistrictState = (code: string, value: any) => {
    //     Utils.setDistrictState(code, value, form);
    //     if (Utils.isNotNull(value?.data?.id)) {
    //     }
    //     getData();
    // }

    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
        if (Utils.isNotNull(value?.data?.id)) {
        }
        getData();
    }

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);
    const [cardForecastInformation, setCardForecastInformation] = useState<CardForecastInformation>();

    const {sessionStore} = useStore();
    useUserMapConfig({form, setDisableRegion, setDisableProvince, setDisableDistrict})

    const [activeKey, setActiveKey] = useState(ChartForecastTypeEnum.INTERVENTION_NEEDED.toString());
    const handleChange = (key: string) => {
        setActiveKey(key);
    };

    useEffect(() => {
        form.setFieldsValue({
            forecastingPeriod: 1
        });
    }, []);

    const getData = () => {
        const isValidUser = useUserValidation(form.getFieldValue('provinceId'), sessionStore?.appSession?.user);
        if (!isValidUser) {
            return;
        }

        const req =
            {
                body: {
                    provinceId: form.getFieldValue('provinceId'),
                    // districtId: form.getFieldValue('districtId'),
                    provinceCode: form.getFieldValue('provinceCode'),
                    communeId: form.getFieldValue('communeId'),
                    forecastingPeriod: form.getFieldValue('forecastingPeriod'),
                }
            };

        ForecastInformationApiResourceService.getRiskForecast(req).then(result => {
            if (result?.data && result?.data?.length > 0) {
                const listData: Prediction[] = result.data
                    .map((commune: CommuneForecast) => commune.data?.slice().reverse().find((item: Prediction) => { // @ts-ignore
                        return item && (item.pred_case_mean || 0) > 0
                    }))
                    .filter((prediction: any): prediction is Prediction => prediction !== undefined);

                const cardForecastInformation: CardForecastInformation = {
                    addressLow: listData.filter((item) => Utils.getRiskLevel(item) === "Low").length,
                    addressHigh: listData.filter((item) => Utils.getRiskLevel(item) === "High").length,
                    addressModerate: listData.filter((item) => Utils.getRiskLevel(item) === "Moderate").length,
                    predCases: listData.reduce((sum, item) => sum + parseInt(String((item?.pred_case_mean || 0)), 10), 0), // Tổng số ca dự báo
                };

                setCardForecastInformation(cardForecastInformation);
            } else {
                setCardForecastInformation({});
            }
        })
    }

    return <div>
        <Form form={form}>
            <Row gutter={[12, 12]} style={{alignItems: 'stretch'}}>
                <ColSpanResponsive span={4} className={"background-white pt-3"}>
                    <Row gutter={12}>
                        <ColSpanResponsive span={24}>
                            <Clock/>
                        </ColSpanResponsive>
                        <ColSpanResponsive span={24}>
                            <div className={"border"}>
                                <p className={"font-bold mb-0"}>{t('pageTitle')}</p>
                                {/*<FloatLabel label={t('Region')}>*/}
                                {/*    <Form.Item name={'regionCode'}>*/}
                                {/*        <OrdSelect allowClear={true} onChange={setRegionState}*/}
                                {/*                   disabled={disableRegion}*/}
                                {/*                   datasource={regionOptions}/>*/}
                                {/*    </Form.Item>*/}
                                {/*</FloatLabel>*/}
                                <FloatLabel label={t('Province')}>
                                    <Form.Item name={'provinceCode'}>
                                        <OrdSelect allowClear={true} onChange={setProvinceState}
                                                   disabled={disableProvince}
                                                   datasource={provinceSelect}/>
                                    </Form.Item>
                                </FloatLabel>
                                {/*<FloatLabel label={t('District')}>*/}
                                {/*    <Form.Item name={'districtCode'}>*/}
                                {/*        <OrdSelect*/}
                                {/*            datasource={districtOptions}*/}
                                {/*            onChange={setDistrictState}*/}
                                {/*            disabled={disableDistrict}*/}
                                {/*            allowClear*/}
                                {/*        />*/}
                                {/*    </Form.Item>*/}
                                {/*</FloatLabel>*/}
                                <FloatLabel label={t('Commune')}>
                                    <Form.Item name={'communeCode'}>
                                        <OrdSelect
                                            datasource={communeOptions}
                                            onChange={setCommuneState}
                                            disabled={disableCommune}
                                            allowClear
                                        />
                                    </Form.Item>
                                </FloatLabel>
                                <FloatLabel label={t('cycle')} style={{marginTop: 15}}>
                                    <Form.Item name='forecastingPeriod'>
                                        <OrdSelect datasource={{
                                            data: [
                                                {value: 1, label: '1 ' + t('month')},
                                                {value: 2, label: '2 ' + t('month')},
                                                {value: 3, label: '3 ' + t('month')},
                                            ]
                                        }} onChange={getData}></OrdSelect>
                                    </Form.Item>
                                </FloatLabel>
                            </div>
                        </ColSpanResponsive>
                    </Row>
                </ColSpanResponsive>
                <ColSpanResponsive span={20} className={"background-white pt-3"}>
                    <Row gutter={12} className={"background-white"}>
                        <ColSpanResponsive span={24}>
                            <div className="dashboard">
                                <CardDashboard title={t('addressHigh')}
                                               bigNumber={cardForecastInformation?.addressHigh || 0} color={"bg-red"}/>
                                <CardDashboard title={t('addressModerate')}
                                               bigNumber={cardForecastInformation?.addressModerate || 0}
                                               color={"bg-orange"}/>
                                <CardDashboard title={t('addressLow')}
                                               bigNumber={cardForecastInformation?.addressLow || 0} color={"bg-green"}/>
                                <CardDashboard title={t('2sd')} bigNumber={0} color={"bg-blue"}/>
                                <CardDashboard title={t('predCases')}
                                               bigNumber={cardForecastInformation?.predCases || 0} smallNumber={0}
                                               color={"bg-yellow"}/>
                            </div>
                        </ColSpanResponsive>
                        <ColSpanResponsive span={24}>
                            <div className={"border"}>
                                <Tabs activeKey={activeKey} onChange={handleChange}>
                                    <TabPane
                                        key={ChartForecastTypeEnum.INTERVENTION_NEEDED}
                                        tab={tEnum('ComboEnum.ChartForecastTypeEnum.INTERVENTION_NEEDED')}
                                    >
                                        {<InterventionMapWidget
                                            provinceId={provinceId}
                                            // districtId={districtId}
                                            communeId={communeId}
                                        />}
                                    </TabPane>
                                    <TabPane
                                        key={ChartForecastTypeEnum.OUTBREAK_RISK}
                                        tab={tEnum('ComboEnum.ChartForecastTypeEnum.OUTBREAK_RISK')}
                                    >
                                        {<RiskMapWidget
                                            provinceId={provinceId}
                                            communeId={communeId}
                                            map100KPopulation={false}
                                        />}
                                    </TabPane>
                                    <TabPane
                                        key={ChartForecastTypeEnum.CASES_FORECAST}
                                        tab={tEnum('ComboEnum.ChartForecastTypeEnum.CASES_FORECAST')}
                                    >
                                        <IncidenceMapWidget
                                            provinceId={provinceId}
                                            communeId={communeId}
                                        />
                                    </TabPane>
                                    <TabPane
                                        key={ChartForecastTypeEnum.CASES_FORECAST_PER_100K}
                                        tab={tEnum('ComboEnum.ChartForecastTypeEnum.CASES_FORECAST_PER_100K')}
                                    >
                                        <RiskMapWidget
                                            provinceId={provinceId}
                                            communeId={communeId}
                                            map100KPopulation={true}
                                        />
                                    </TabPane>
                                </Tabs>
                            </div>
                        </ColSpanResponsive>
                        <ColSpanResponsive span={24}>
                            <div className={"border"}>
                                <DenguePlotWidget/>
                            </div>
                        </ColSpanResponsive>
                    </Row>
                </ColSpanResponsive>
            </Row>

            <Form.Item name={'regionId'} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={'provinceId'} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={'provinceCode'} hidden>
                <Input/>
            </Form.Item>
            {/*<Form.Item name={'districtId'} hidden>*/}
            {/*    <Input/>*/}
            {/*</Form.Item>*/}
            <Form.Item name={'communeId'} hidden>
                <Input/>
            </Form.Item>
        </Form>
    </div>;
}
export default observer(ForecastInformation);

