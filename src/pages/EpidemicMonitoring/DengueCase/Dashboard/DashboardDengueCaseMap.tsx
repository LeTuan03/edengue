import React, { useEffect, useState } from "react";
import "ol/ol.css";
import { Col, Form, Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import Utils from "@ord-core/utils/utils";
// import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import {
    CommuneDto,
    DistrictDto,
    InformationDigitalMapDto, ProvinceDto,
    TypeFilterDashboardEnum
} from "@api/my-shop/index.defs";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { useTranslation } from "react-i18next";
import { InformationOfCaseApiResourceService } from "@api/my-shop/InformationOfCaseApiResourceService";
import { ProvinceApiResourceService } from "@api/my-shop/ProvinceApiResourceService";
// import { DistrictApiResourceService } from "@api/my-shop/DistrictApiResourceService";
import { CommuneApiResourceService } from "@api/my-shop/CommuneApiResourceService";
import { UseSelectMonth } from "@ord-components/forms/select/selectDataSource/useSelectMonth";
import { UseSelectWeek } from "@ord-components/forms/select/selectDataSource/useSelectWeek";
import { useWatch } from "antd/es/form/Form";
import { useSelectTypeFilterDashboard } from "@ord-components/forms/select/selectDataSource/useSelectTypeFilterDashboard";
import DengueCaseMap from "@pages/EpidemicMonitoring/DengueCase/Dashboard/DengueCaseMap";
import OrdRadio from "@ord-components/forms/select/OrdRadio";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import WeeklyChart from "@pages/Chart/WeeklyChart";
import MonthlyCasesChart from "@pages/Chart/MonthlyChart";
import useUserValidation from "@ord-core/config/useUserValidation";
import { useStore } from "@ord-store/index";
import uiUtils from "@ord-core/utils/ui.utils";

const DashboardDengueCaseMap = () => {
    const { t } = useTranslation(["chart"]);
    const [form] = Form.useForm();

    const [defaultPosition, setDefaultPosition] = useState<number[]>([]);
    const [geoJsonPoint, setGeoJsonPoint] = useState<any>();
    const [geoJsonPolygon, setGeoJsonPolygon] = useState<any>();

    const [zoomMap, setZoomMap] = useState(15);

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);

    const provinceSelect = useSelectProvince(null);
    const typeFilterDashboardSelects = useSelectTypeFilterDashboard();
    const monthSelects = UseSelectMonth(Form.useWatch("year", form));
    const weekSelects = UseSelectWeek(Form.useWatch("year", form));

    const heightMap = window.innerHeight - 300;
    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
        if (Utils.isNotNull(value?.data?.id)) {
            ProvinceApiResourceService.getById({ id: value?.data?.id }).then((result: ProvinceDto) => {
                setDefaultPosition([result.longitude || 0, result.latitude || 0]);
                setZoomMap(9.6);
            })
        }
    }
    /* Bỏ lọc fillter theo district **/
    // const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    // const setDistrictState = (code: string, value: any) => {
    //     Utils.setDistrictState(code, value, form);
    //     if (Utils.isNotNull(value?.data?.id)) {
    //         DistrictApiResourceService.getById({ id: value?.data?.id }).then((result: DistrictDto) => {
    //             setDefaultPosition([result.longitude || 0, result.latitude || 0]);
    //             setZoomMap(11);
    //         })
    //     }
    // }

    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
        if (Utils.isNotNull(value?.data?.id)) {
            CommuneApiResourceService.getById({ id: value?.data?.id }).then((result: CommuneDto) => {
                setDefaultPosition([result.longitude || 0, result.latitude || 0]);
                setZoomMap(12);
            })
        }
    }
    const typeFilter = useWatch('typeFilter', form);
    const typeReport = useWatch('typeReport', form);
    const { sessionStore } = useStore();

    useUserMapConfig({ form, setDisableRegion, setDisableProvince, setDisableCommune, setZoomMap, setDefaultPosition });
    useEffect(() => {
        form.setFieldsValue({
            typeFilter: TypeFilterDashboardEnum.ONE_MONTH,
            typeReport: 2
        });
    }, []);

    // Sửa lại filter cho map
    const getDataMap = () => {
        const isValidUser = useUserValidation(form.getFieldValue('provinceId'), sessionStore?.appSession?.user);
        if (!isValidUser) {
            return;
        }

        const req =
        {
            body: {
                provinceCode: form.getFieldValue('provinceCode'),
                provinceId: form.getFieldValue('provinceId'),
                communeId: form.getFieldValue('communeId'),
                typeFilter: form.getFieldValue('typeFilter'),
                month: form.getFieldValue('month'),
                week: form.getFieldValue('week')
            }
        };
 
        if (typeReport === 2) {
            uiUtils.setBusy();
            InformationOfCaseApiResourceService.getDigitalMap(req)
                .finally(() => {
                    uiUtils.clearBusy();
                })
                .then((result: InformationDigitalMapDto) => {
                    const geoJsonPointList = Utils.convertGeoJsonPoint(result);
                    setGeoJsonPoint(geoJsonPointList);
                    // Bỏ field value theo districtId
                    if (geoJsonPointList.length > 0 && Utils.isNullOrEmpty(form.getFieldValue('provinceId') && Utils.isNullOrEmpty(form.getFieldValue('communeId')))) {
                        if (geoJsonPointList[0]?.geometryPoint?.coordinates) {
                            setDefaultPosition(geoJsonPointList[0].geometryPoint.coordinates);
                        }
                    }

                    setGeoJsonPolygon(Utils.convertGeoJsonPolygon(result));
                })
        } else if (typeReport === 1) {
            uiUtils.setBusy();
            InformationOfCaseApiResourceService.getDigitalMapDetailCase(req)
                .finally(() => {
                    uiUtils.clearBusy();
                }).then((result: InformationDigitalMapDto) => {
                    const geoJsonPointList = Utils.convertGeoJsonPoint(result);
                    setGeoJsonPoint(geoJsonPointList);
                    // Bỏ field value theo districtId
                    if (geoJsonPointList.length > 0 && Utils.isNullOrEmpty(form.getFieldValue('provinceId') && Utils.isNullOrEmpty(form.getFieldValue('communeId')))) {
                        if (geoJsonPointList[0]?.geometryPoint?.coordinates) {
                            setDefaultPosition(geoJsonPointList[0].geometryPoint.coordinates);
                        }
                    }

                    setGeoJsonPolygon(Utils.convertGeoJsonPolygon(result));
                })
        }
    }

    useEffect(() => {
        getDataMap();
    }, [typeReport, typeFilter, form.getFieldValue('provinceId'), form.getFieldValue('communeId')]);

    useEffect(() => {
        if (typeReport === 2) {
            form.setFieldsValue({
                typeFilter: TypeFilterDashboardEnum.ONE_MONTH,
            });
        } else if (typeReport === 1) {
            form.setFieldsValue({
                typeFilter: TypeFilterDashboardEnum.TWO_WEEK,
            });
        }
    }, [typeReport]);

    return (
        <>  <Form form={form}>
            <Row gutter={[12, 8]}>
                <Col span={14}>
                    <div className={'ord-container-box'}>
                        <Row gutter={[12, 8]}>
                            <ColSpanResponsive span={5}>
                                <FloatLabel label={t('dashboardDengueCaseTypeMap')}>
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
                                </FloatLabel>
                            </ColSpanResponsive>
                            <ColSpanResponsive span={5}>
                                <FloatLabel label={t('dashboardDengueCaseTime')}>
                                    <Form.Item name='typeFilter'>
                                        <OrdSelect datasource={typeFilterDashboardSelects}
                                        ></OrdSelect>
                                    </Form.Item>
                                </FloatLabel>
                            </ColSpanResponsive>
                            {typeFilter == 'SELECT_MONTH' &&
                                <ColSpanResponsive span={4}>
                                    <FloatLabel label={t('month')}>
                                        <Form.Item name='month'>
                                            <OrdSelect datasource={monthSelects} allowClear
                                                onChange={getDataMap}></OrdSelect>
                                        </Form.Item>
                                    </FloatLabel>
                                </ColSpanResponsive>
                            }
                            {typeFilter == 'SELECT_WEEK' &&
                                <ColSpanResponsive span={4}>
                                    <FloatLabel label={t('week')}>
                                        <Form.Item name='week'>
                                            <OrdSelect datasource={weekSelects} onChange={getDataMap}></OrdSelect>
                                        </Form.Item>
                                    </FloatLabel>
                                </ColSpanResponsive>
                            }
                            <ColSpanResponsive span={4}>
                                <FloatLabel label={t('Province')}>
                                    <Form.Item name={'provinceCode'}>
                                        <OrdSelect allowClear={true} onChange={setProvinceState}
                                            disabled={disableProvince}
                                            datasource={provinceSelect} />
                                    </Form.Item>
                                </FloatLabel>
                            </ColSpanResponsive>
                            {/** bỏ filter district ngoài màn hình */}
                            {/*e*/}
                            {/*<ColSpanResponsive span={4}>*/}
                            {/*    <FloatLabel label={t('District')}>*/}
                            {/*        <Form.Item name={'districtCode'}>*/}
                            {/*            <OrdSelect*/}
                            {/*                datasource={districtOptions}*/}
                            {/*                onChange={setDistrictState}*/}
                            {/*                disabled={disableDistrict}*/}
                            {/*                allowClear*/}
                            {/*            />*/}
                            {/*        </Form.Item>*/}
                            {/*    </FloatLabel>*/}
                            {/*</ColSpanResponsive>*/}
                            <ColSpanResponsive span={4}>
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
                            </ColSpanResponsive>
                            <ColSpanResponsive span={24}>
                                <div>
                                    <DengueCaseMap zoom={zoomMap} defaultCenter={defaultPosition}
                                        typeReport={typeReport}
                                        geoJsonPointData={geoJsonPoint} geoJsonPolygonData={geoJsonPolygon}
                                        height={heightMap + 'px'} />
                                </div>
                            </ColSpanResponsive>
                        </Row>
                    </div>
                </Col>
                <Col span={10}>
                    <div className={'ord-container-box'}>
                        <Row gutter={[12, 8]}>
                            <ColSpanResponsive span={24}>
                                <WeeklyChart heightMap={heightMap/2 - 20}
                                    titleMap={t('dashboardDengueCaseWeek')}
                                    typeData={"CASES"}
                                    provinceId={form.getFieldValue('provinceId')}
                                    // districtId={form.getFieldValue('districtId')}
                                    communeId={form.getFieldValue('communeId')} />
                            </ColSpanResponsive>
                            <ColSpanResponsive span={24}>
                                <MonthlyCasesChart heightMap={heightMap/2 - 20}
                                    titleMap={t('dashboardDengueCaseMonth')}
                                    typeData={"CASES"}
                                    provinceId={form.getFieldValue('provinceId')}
                                    // districtId={form.getFieldValue('districtId')}
                                    communeId={form.getFieldValue('communeId')} />
                            </ColSpanResponsive>
                        </Row>
                    </div>
                </Col>
            </Row>
        </Form>
        </>
    )
};

export default DashboardDengueCaseMap;
