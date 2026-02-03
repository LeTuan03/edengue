import * as React from 'react';
import {useEffect, useState} from 'react';
import {Form, Input, Row} from "antd";
import './style-dashboard.css';
import {observer} from "mobx-react-lite";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import {useTranslation} from "react-i18next";
import {useSelectProvince} from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import Utils from "@ord-core/utils/utils";
// import {useSelectDistrict} from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";
import {
    CasebyMonthDashboardChartDto,
    CommuneDto,
    // DistrictDto,
    EnumWidgetSettingDtoKey,
    InformationCardDashboardDto,
    InformationDigitalMapDto,
    ProvinceDto,
    TypeFilterDashboardEnum,
    TypeReportEnum,
    VectorByMonthDashboardChartDto,
    WidgetSettingDto,
} from "@api/my-shop/index.defs";
import DengueCaseMap from "@pages/EpidemicMonitoring/DengueCase/Dashboard/DengueCaseMap";
import {InformationOfCaseApiResourceService} from "@api/my-shop/InformationOfCaseApiResourceService";
import {ProvinceApiResourceService} from "@api/my-shop/ProvinceApiResourceService";
// import {DistrictApiResourceService} from "@api/my-shop/DistrictApiResourceService";
import {CommuneApiResourceService} from "@api/my-shop/CommuneApiResourceService";

import OutbreakByRegionChart from './OutbreakByRegionChart';
import Clock from "@ord-components/clock/clock";
import CardDashboard from "@ord-components/card-dashboard/card-dashboard";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import WeeklyChart from "@pages/Chart/WeeklyChart";
import OrdRadio from "@ord-components/forms/select/OrdRadio";
import { FormInstance, useWatch } from "antd/es/form/Form";
import { DashboardApiResourceService } from "@api/my-shop/DashboardApiResourceService";
import CaseDistributionChart from "./CaseDistributionChart";
import CasesByRegionChart from "./CasesByRegionChart";
import EpidemicByRegionCard from "./EpidemicByRegionCard";

import AllocationCard from "./AllocationCard";
import LineChart from "./LineChart";
import GroupedBarChart from "./GroupedBarChart";
import CompareCard from "./CompareCard";
import TrendCard from "./TrendCard";
import StackedBarChart from "./StackedBarChart";
import RelationshipCard from "./RelationshipCard";
import DensityCard from "./DensityCard";

import MonthlyChart from "@pages/Chart/MonthlyChart";
import NumberUtil from "@ord-core/utils/number.util";
import useUserValidation from '@ord-core/config/useUserValidation';
import {useStore} from "@ord-store/index";
import MonthlyInfectionVectorChart from "@pages/Chart/MonthlyInfectionVectorChart";
import uiUtils from "@ord-core/utils/ui.utils";
import {UserSettingApiResourceService} from '@api/my-shop/UserSettingApiResourceService';
import {checkPermissionUser} from "@ord-core/utils/auth.utils";
import {useSelectTypeFilterDashboard} from '@ord-components/forms/select/selectDataSource/useSelectTypeFilterDashboard';
import {UseSelectMonth} from '@ord-components/forms/select/selectDataSource/useSelectMonth';
import {UseSelectWeek} from '@ord-components/forms/select/selectDataSource/useSelectWeek';
import {useSelectRegion} from "@ord-components/forms/select/selectDataSource/useSelectRegion";

const Dashboard = () => {
    const [form] = Form.useForm();
    const { t } = useTranslation('chart');

    const provinceId = Form.useWatch("provinceId", form);
    const communeId = Form.useWatch("communeId", form);
    const typeFilter = useWatch('typeFilter', form);
    const week = useWatch('week', form);
    const month = useWatch('month', form);

    const regionOptions = useSelectRegion();
    const setRegionState = (code: string, value: any) => {
        Utils.setRegionState(code, value, form);
    }

    const provinceSelect = useSelectProvince(Form.useWatch("regionCode", form));
    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
        if (Utils.isNotNull(value?.data?.id)) {
            ProvinceApiResourceService.getById({id: value?.data?.id}).then((result: ProvinceDto) => {
                setDefaultPosition([result.longitude || 0, result.latitude || 0]);
                setZoomMap(4);
            })
        } 
    }

    // const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    // const setDistrictState = (code: string, value: any) => {
    //     Utils.setDistrictState(code, value, form);
    //     if (Utils.isNotNull(value?.data?.id)) {
    //         DistrictApiResourceService.getById({id: value?.data?.id}).then((result: DistrictDto) => {
    //             setDefaultPosition([result.longitude || 0, result.latitude || 0]);
    //             setZoomMap(11.6);
    //         })
    //     }
    // }

    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
        if (Utils.isNotNull(value?.data?.id)) {
            CommuneApiResourceService.getById({id: value?.data?.id}).then((result: CommuneDto) => {
                setDefaultPosition([result.longitude || 0, result.latitude || 0]);
                setZoomMap(10);
            })
        }
    }

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);

    const [defaultPosition, setDefaultPosition] = useState<number[]>([]);
    const [geoJsonPoint, setGeoJsonPoint] = useState<any>();
    const [geoJsonPolygon, setGeoJsonPolygon] = useState<any>();
    const [cardInformation, setCardInformation] = useState<InformationCardDashboardDto>();
    const [zoomMap, setZoomMap] = useState(15);
    const typeReport = useWatch('typeReport', form);
    const {sessionStore} = useStore();
    const [lstWidget, setLstWidget] = useState<WidgetSettingDto[]>([]);
    const [viewDashboard, setViewDashboard] = useState<boolean>(false);
    const typeFilterDashboardSelects = useSelectTypeFilterDashboard();
    const monthSelects = UseSelectMonth(Form.useWatch("year", form));
    const weekSelects = UseSelectWeek(Form.useWatch("year", form));

    useUserMapConfig({
        form,
        setDisableRegion,
        setDisableProvince,
        setDisableCommune,
        setZoomMap,
        setDefaultPosition
    })
    useEffect(() => {
        setViewDashboard(checkPermissionUser(sessionStore.appSession, 'ViewDashboard'));
        form.setFieldsValue({
            typeFilter: TypeFilterDashboardEnum.FROM_BEGIN_YEAR,
            typeReport: 2
        });

        const fetch = async () => {
            try {
                const result = await UserSettingApiResourceService.getByCurrentUser();
                if (result.isSuccessful) {
                    setLstWidget(result.data?.widgets?.filter(x => (x.show ?? false) || []) || [])
                } else {
                    uiUtils.showError(result.errorTranslate)
                }
            } catch (error) {
                uiUtils.showError(t('errorDefaultMessage'))
            }
        };
        fetch().then();
    }, [])

    useEffect(() => {
        getData();
    }, [form.getFieldValue('typeReport'), provinceId, communeId
        , typeFilter, month, week
    ],);

    const [dataCaseMonth, setDataCaseMonth] = useState<CasebyMonthDashboardChartDto[]>([]);
    const [dataVectorCurrent, setDataVectorCurrent] = useState<VectorByMonthDashboardChartDto[]>([]);
    useEffect(() => {
        DashboardApiResourceService.caseByMonth({
            body: {
                provinceId: provinceId,
                communeId: communeId
            }
        }).then(result => {
            setDataCaseMonth(result);
        });

        DashboardApiResourceService.vectorByMonth({
            body: {
                provinceId: provinceId,
                communeId: communeId
            }
        }).then(result => {
            setDataVectorCurrent(result);
        });

    }, [provinceId, communeId]);
    // CN_14
    const getData = () => {
        const isValidUser = useUserValidation(provinceId, sessionStore?.appSession?.user);
        if (!isValidUser) {
            return;
        }

        if (typeFilter == null) {
            return;
        }
        if (typeFilter == TypeFilterDashboardEnum.SELECT_MONTH && month == null) {
            return;
        }
        if (typeFilter == TypeFilterDashboardEnum.SELECT_WEEK && week == null) {
            return;
        }

        const req =
            {
                body: {
                    regionId: form.getFieldValue('regionId'),
                    provinceCode: form.getFieldValue('provinceCode'),
                    provinceId: provinceId,
                    // communeId: communeId,
                    typeFilter: typeFilter,
                    month: month,
                    week: week
                }
            };

        if (form.getFieldValue('typeReport') === 2) {
            InformationOfCaseApiResourceService.getDigitalMap(req)
                .finally(() => {
                }).then((result: InformationDigitalMapDto) => {
                const geoJsonPointList = Utils.convertGeoJsonPoint(result);
                setGeoJsonPoint(geoJsonPointList);
                /** Bỏ check với districtId*/
                if (geoJsonPointList.length > 0 && Utils.isNullOrEmpty(provinceId && Utils.isNullOrEmpty(communeId))) {
                    if (geoJsonPointList[0]?.geometryPoint?.coordinates) {
                        setDefaultPosition(geoJsonPointList[0].geometryPoint.coordinates);
                    }
                }
                setGeoJsonPolygon(Utils.convertGeoJsonPolygon(result));
            })
        }
        else if (form.getFieldValue('typeReport') === 1) {
            InformationOfCaseApiResourceService.getDigitalMapDetailCase(req)
                .finally(() => {
                }).then((result: InformationDigitalMapDto) => {
                const geoJsonPointList = Utils.convertGeoJsonPoint(result);
                setGeoJsonPoint(geoJsonPointList);
                /** Bỏ check với districtId */
                if (geoJsonPointList.length > 0 && Utils.isNullOrEmpty(provinceId && Utils.isNullOrEmpty(communeId))) {
                    if (geoJsonPointList[0]?.geometryPoint?.coordinates) {
                        setDefaultPosition(geoJsonPointList[0].geometryPoint.coordinates);
                    }
                }
                setGeoJsonPolygon(Utils.convertGeoJsonPolygon(result));
            })
        }

        DashboardApiResourceService.getInformationCard(req).then((result: InformationCardDashboardDto) => {
            setCardInformation(result);
        })
    }

    return <div>
        {viewDashboard && <Form form={form}>
            <Row gutter={[10, 10]} style={{alignItems: 'stretch'}}>
                <ColSpanResponsive span={4} className={"background-white pt-3"}>
                    <Row gutter={10}>
                        <ColSpanResponsive span={24}>
                            <Clock/>
                        </ColSpanResponsive>
                        <ColSpanResponsive span={24}>
                            <div className={"border"}>
                                <FloatLabel label={t('dashboardDengueCaseTime')}>
                                    <Form.Item name='typeFilter'>
                                        <OrdSelect datasource={typeFilterDashboardSelects}
                                        ></OrdSelect>
                                    </Form.Item>
                                </FloatLabel>
                                <FloatLabel
                                    label={typeFilter == 'SELECT_MONTH' ? t('month') : (typeFilter == 'SELECT_WEEK' ? t('week') : '')}>
                                    <Form.Item name='month' hidden={typeFilter != 'SELECT_MONTH'}>
                                        <OrdSelect datasource={monthSelects}
                                        ></OrdSelect>
                                    </Form.Item>
                                    <Form.Item name='week' hidden={typeFilter != 'SELECT_WEEK'}>
                                        <OrdSelect datasource={weekSelects}
                                        ></OrdSelect>
                                    </Form.Item>
                                </FloatLabel>
                                {/*<FloatLabel label={t('Region')}>*/}
                                {/*    <Form.Item name={'regionCode'}>*/}
                                {/*        <OrdSelect  allowClear={true} onChange={setRegionState}*/}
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
                                            disabled={disableCommune}
                                            onChange={setCommuneState}
                                            allowClear
                                        />
                                    </Form.Item>
                                </FloatLabel>
                            </div>
                            {/* <EpidemicByRegionCard provinceId={provinceId}
                                                  // districtId={districtId}
                                                  communeId={communeId}
                                                  typeFilter={typeFilter}
                                                  month={month}
                                                  week={week}
                            /> */}
                        </ColSpanResponsive>
                    </Row>
                </ColSpanResponsive>
                <ColSpanResponsive span={20} className={"background-white pt-3"}>
                    <Row gutter={10} className={"background-white"}>
                        <ColSpanResponsive span={24}>
                            <div className="dashboard">
                                <CardDashboard title={t('dashboardCasesMonth')}
                                    bigNumber={cardInformation?.casesWeekCurrent || 0}
                                    smallNumber={cardInformation?.casesMonthCurrent || 0}
                                    color={"bg-purple"} />
                                <div className={`card bg-orange`}>
                                    <div className={"title"}>{t('dashboardSevereDeathWeek')}</div>
                                    <div
                                        className="big-number">{NumberUtil.formatNumber(cardInformation?.severeCasesWeekCurrent || 0)}
                                        /{NumberUtil.formatNumber(cardInformation?.deathsWeekCurrent || 0)}</div>
                                </div>
                                {/* <CardDashboard title={t('dashboardCasesPer100k')}
                                    bigNumber={cardInformation?.casesPer100k || 0}
                                    smallNumber={cardInformation?.casesTotal || 0}
                                    color={"bg-blue"} /> */}
                                {/* <CardDashboard title={t('dashboardInterventionOutbreaks')}
                                    bigNumber={cardInformation?.interventionOutbreaks || 0}
                                    smallNumber={cardInformation?.totalOutbreaks || 0}
                                    color={"bg-green"} /> */}
                                <CardDashboard title={t('dashboardLocalitiesWithOutbreaks')}
                                    bigNumber={cardInformation?.localitiesWithOutbreaks || 0}
                                    color={"bg-yellow"} />
                            </div>
                        </ColSpanResponsive>
                        {
                            lstWidget.map((it: WidgetSettingDto, idx) => {
                                return (
                                    <Widget key={idx}
                                            item={it}
                                            zoomMap={zoomMap}
                                            defaultPosition={defaultPosition}
                                            typeReport={typeReport}
                                            geoJsonPoint={geoJsonPoint}
                                            geoJsonPolygon={geoJsonPolygon}
                                            form={form}
                                            cardInformation={cardInformation}
                                            dataCaseMonth={dataCaseMonth}
                                            dataVectorCurrent={dataVectorCurrent}
                                            provinceId={provinceId}
                                            // districtId={districtId}
                                            communeId={communeId}
                                    />
                                )
                            })
                        }
                    </Row>
                </ColSpanResponsive>
            </Row>
            <Form.Item name={'regionId'} hidden>
                <Input />
            </Form.Item>
            <Form.Item name={'provinceId'} hidden>
                <Input />
            </Form.Item>
            {/*<Form.Item name={'districtId'} hidden>*/}
            {/*    <Input/>*/}
            {/*</Form.Item>*/}
            <Form.Item name={'communeId'} hidden>
                <Input />
            </Form.Item>
        </Form>}
    </div>;
}
export default observer(Dashboard);

const Widget = (props: {
    item: WidgetSettingDto,
    zoomMap: number,
    defaultPosition: any,
    typeReport?: 1 | 2
    geoJsonPoint: any,
    geoJsonPolygon: any,
    form: FormInstance,
    cardInformation?: InformationCardDashboardDto,
    dataCaseMonth?: CasebyMonthDashboardChartDto[],
    dataVectorCurrent?: VectorByMonthDashboardChartDto[],
    provinceId?: string,
    communeId?: string
}) => {
    const {
        item,
        zoomMap,
        defaultPosition,
        typeReport,
        geoJsonPoint,
        geoJsonPolygon,
        form,
        cardInformation,
        dataCaseMonth,
        dataVectorCurrent,
        provinceId,
        // districtId,
        communeId
    } = props
    const { t } = useTranslation('chart');
    return (
        <ColSpanResponsive span={item.w || 12}>
            {item.key === EnumWidgetSettingDtoKey.CASE_DASHBOARD &&
                <div className={"border"}>
                    <Form.Item name='typeReport'>
                        <OrdRadio datasource={{
                            data: [
                                {
                                    value: 2,
                                    label: t('dashboardCase')
                                },
                                { value: 1, label: t('dashboardCaseDetail') },
                            ]
                        }}></OrdRadio>
                    </Form.Item>
                    <DengueCaseMap zoom={zoomMap} defaultCenter={defaultPosition}
                        typeReport={typeReport}
                        geoJsonPointData={geoJsonPoint} geoJsonPolygonData={geoJsonPolygon}
                        height={516 + 'px'} />
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.CASE_WEEK &&
                <div className={"border"}>
                    <WeeklyChart heightMap={479}
                                 titleMap={t('dashboardChartCaseWeek')}
                                 typeData={"CASES"}
                                 provinceId={provinceId}
                                 communeId={communeId}/>
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.CASE_MONTH &&
                <div className={"border"}>
                    <MonthlyChart heightMap={400}
                                  titleMap={t('dashboardChartCaseMonth')}
                                  typeData={"CASES"}
                                  provinceId={provinceId}
                                  communeId={communeId}/>
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.CASE_AGE &&
                <div className={"border distri-bution-chart"}>
                    <CaseDistributionChart data={cardInformation || {}} />
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.CASE_POSITION_MONTH &&
                <div className={"border"}>
                    <CasesByRegionChart typeReport={TypeReportEnum.MONTH}
                                        provinceId={provinceId}
                                        communeId={communeId}
                                        typeFilter={form.getFieldValue('typeFilter')}
                                        month={form.getFieldValue('month')}
                                        week={form.getFieldValue('week')}
                    />
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.CASE_POSITION_WEEK &&
                <div className={"border"}>
                    <CasesByRegionChart typeReport={TypeReportEnum.WEEK}
                                        provinceId={provinceId}
                                        communeId={communeId}
                                        typeFilter={form.getFieldValue('typeFilter')}
                                        month={form.getFieldValue('month')}
                                        week={form.getFieldValue('week')}
                    />
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.OUTBREAK &&
                <div className={"border stacked-bar-chart"}>
                    <div className={"title"}>{t('dashboardChartOutbreak')}</div>
                    <OutbreakByRegionChart provinceId={provinceId}
                                           communeId={communeId}
                                           typeFilter={form.getFieldValue('typeFilter')}
                                           month={form.getFieldValue('month')}
                                           week={form.getFieldValue('week')}/>
                    <div className={"title-bottom"}>{t('dashboardOutbreak')}</div>
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.OUTBREAK_WEEK &&
                <div className={"border"}>
                    <WeeklyChart heightMap={400}
                                 titleMap={t('dashboardChartOutbreakWeek')}
                                 typeData={"OUTBREAK"}
                                 provinceId={provinceId}
                                 communeId={communeId}/>
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.OUTBREAK_MONTH &&
                <div className={"border"}>
                    <MonthlyChart heightMap={400}
                                  titleMap={t('dashboardChartOutbreakMonth')}
                                  typeData={"OUTBREAK"}
                                  provinceId={provinceId}
                                  communeId={communeId}/>
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.VECTOR_MONTH &&
                <div className={"border"}>
                    <MonthlyInfectionVectorChart titleMap={t('dashboardChartVectoMonth')}
                                                 heightMap={400}
                                                 provinceId={provinceId}
                                                 communeId={communeId}/>
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.CASE_MONTH_STACKED &&
                <div className={"border"}>
                    <AllocationCard dataCaseMonth={props.dataCaseMonth}/>
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.CASE_MONTH_LINE &&
                <div className={"border"}>
                    <LineChart dataCaseMonth={props.dataCaseMonth}/>
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.CASE_MONTH_GROUPED &&
                <div className={"border"}>
                    <GroupedBarChart dataCaseMonth={props.dataCaseMonth}/>
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.CASE_MONTH_HEATMAP &&
                <div className={"border"}>
                    <RelationshipCard dataCaseMonth={props.dataCaseMonth}/>
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.BUG_MONTH &&
                <div className={"border"}>
                    <CompareCard dataVectorCurrent={props.dataVectorCurrent}/>
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.BUG_MONTH_LINE &&
                <div className={"border"}>
                    <TrendCard/>
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.BUG_MONTH_ANTI &&
                <div className={"border"}>
                    <StackedBarChart dataVectorCurrent={props.dataVectorCurrent}/>
                </div>
            }
            {item.key === EnumWidgetSettingDtoKey.BUG_MONTH_RELATION &&
                <div className={"border"}>
                    <DensityCard dataVectorCurrent={props.dataVectorCurrent}/>
                </div>
            }
        </ColSpanResponsive>);
}
