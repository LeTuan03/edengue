import React, { useEffect, useState } from "react";
import "ol/ol.css";
import { Col, Form, Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import Utils from "@ord-core/utils/utils";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import {
    CommuneDto,
    DistrictDto,
    InformationDigitalMapDto, ProvinceDto
} from "@api/my-shop/index.defs";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { useTranslation } from "react-i18next";
import { ProvinceApiResourceService } from "@api/my-shop/ProvinceApiResourceService";
import { DistrictApiResourceService } from "@api/my-shop/DistrictApiResourceService";
import { CommuneApiResourceService } from "@api/my-shop/CommuneApiResourceService";
import { UseSelectMonth } from "@ord-components/forms/select/selectDataSource/useSelectMonth";
import { useWatch } from "antd/es/form/Form";
import OrdRadio from "@ord-components/forms/select/OrdRadio";
import InfectionVectorMap from "@pages/EpidemicMonitoring/InfectionVector/Dashboard/InfectionVectorMap";
import { InformationInfectionVectorApiResourceService } from "@api/my-shop/InformationInfectionVectorApiResourceService";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import { useStore } from "@ord-store/index";
import useUserValidation from "@ord-core/config/useUserValidation";
import MonthlyInfectionVectorChart from "@pages/Chart/MonthlyInfectionVectorChart";

const DashboardInfectionVectorMap = (props: {
    typeReport?: 1 | 2;
}) => {
    const { t } = useTranslation('chart');
    const [form] = Form.useForm();

    const typeReport = 1 || useWatch('typeReport', form);
    const [defaultPosition, setDefaultPosition] = useState<number[]>([]);
    const [geoJsonPoint, setGeoJsonPoint] = useState<any>();
    const [geoJsonPolygon, setGeoJsonPolygon] = useState<any>();

    const [zoomMap, setZoomMap] = useState(15);

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);

    const provinceSelect = useSelectProvince('');
    const monthSelects = UseSelectMonth(Form.useWatch("year", form));
    const heightMap = window.innerHeight - 300;
    const { sessionStore } = useStore();

    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
        if (Utils.isNotNull(value?.data?.id)) {
            ProvinceApiResourceService.getById({ id: value?.data?.id }).then((result: ProvinceDto) => {
                setDefaultPosition([result.longitude || 0, result.latitude || 0]);
                setZoomMap(9.6);
            })
        }
    }

    // const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    // const setDistrictState = (code: string, value: any) => {
    //     Utils.setDistrictState(code, value, form);
    //     if (Utils.isNotNull(value?.data?.id)) {
    //         DistrictApiResourceService.getById({id: value?.data?.id}).then((result: DistrictDto) => {
    //             setDefaultPosition([result.longitude || 0, result.latitude || 0]);
    //              setZoomMap(11);
    //         })
    //     }
    //     getData();
    // }

    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
        if (Utils.isNotNull(value?.data?.id)) {
            CommuneApiResourceService.getById({ id: value?.data?.id }).then((result: CommuneDto) => {
                setDefaultPosition([result.longitude || 0, result.latitude || 0]);
                setZoomMap(13.6);
            })
        }
    }

    useUserMapConfig({ form, setDisableRegion, setDisableProvince, setDisableDistrict, setDisableCommune, setZoomMap, setDefaultPosition });
    useEffect(() => {
        form.setFieldsValue({
            month: new Date().getMonth() + 1,
            typeReport: props.typeReport == 2 ? 2 : 1
        });
    }, []);

    const getDataMap = () => {
        const isValidUser = useUserValidation(form.getFieldValue('provinceId'), sessionStore?.appSession?.user);
        if (!isValidUser) {
            return;
        }
        const req =
        {
            body: {
                provinceId: form.getFieldValue('provinceId'),
                provinceCode: form.getFieldValue('provinceCode'),
                // districtId: form.getFieldValue('districtId'),
                communeId: form.getFieldValue('communeId'),
                typeFilter: form.getFieldValue('typeFilter'),
                month: form.getFieldValue('month'),
                week: form.getFieldValue('week')
            }
        };

        InformationInfectionVectorApiResourceService.getDigitalMap(req).then((result: InformationDigitalMapDto) => {
            const geoJsonPointList = Utils.convertGeoJsonPoint(result);
            setGeoJsonPoint(geoJsonPointList);

            console.log('isValidUser', isValidUser);
            if (geoJsonPointList.length > 0 && Utils.isNullOrEmpty(form.getFieldValue('provinceId')
                && Utils.isNullOrEmpty(form.getFieldValue('provinceId')) && Utils.isNullOrEmpty(form.getFieldValue('communeId')))) {
                if (geoJsonPointList[0]?.geometryPoint?.coordinates) {
                    setDefaultPosition(geoJsonPointList[0].geometryPoint.coordinates);
                }
            }

            setGeoJsonPolygon(Utils.convertGeoJsonPolygon(result));
        })

    }

    useEffect(() => {
        getDataMap();
    }, [typeReport, form.getFieldValue('provinceId'), form.getFieldValue('communeId')]);

    return (
        <>  <Form form={form}>
            <Row gutter={[12, 8]}>
                <Col span={24}>
                    <div className={'ord-container-box'}>
                        <Row gutter={[12, 8]}>
                            {/* <ColSpanResponsive span={4}>
                                <FloatLabel label={t('typeReport')}>
                                    <Form.Item name='typeReport'>
                                        <OrdRadio datasource={{
                                            data: [
                                                {
                                                    value: 1,
                                                    label: t('vectoMap')
                                                },
                                                // {value: 2, label: t('vectoLarvaeCampaign')}
                                            ]
                                        }}></OrdRadio>
                                    </Form.Item>
                                </FloatLabel>
                            </ColSpanResponsive> */}
                            <ColSpanResponsive span={4}>
                                <FloatLabel label={t('month')}>
                                    <Form.Item name='month'>
                                        <OrdSelect datasource={monthSelects} allowClear
                                            onChange={getDataMap}></OrdSelect>
                                    </Form.Item>
                                </FloatLabel>
                            </ColSpanResponsive>
                            <ColSpanResponsive span={4}>
                                <FloatLabel label={t('Province')}>
                                    <Form.Item name={'provinceCode'}>
                                        <OrdSelect allowClear={true} onChange={setProvinceState}
                                            disabled={disableProvince}
                                            datasource={provinceSelect} />
                                    </Form.Item>
                                </FloatLabel>
                            </ColSpanResponsive>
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
                                    <InfectionVectorMap zoom={zoomMap} defaultCenter={defaultPosition}
                                        typeReport={typeReport}
                                        geoJsonPointData={geoJsonPoint}
                                        geoJsonPolygonData={geoJsonPolygon}
                                        height={heightMap + 'px'} />
                                </div>
                            </ColSpanResponsive>
                        </Row>
                    </div>
                </Col>
                <Col span={24}>
                    <div className={'ord-container-box'}>
                        <Row gutter={[12, 8]}>
                            <ColSpanResponsive span={24}>
                                <MonthlyInfectionVectorChart titleMap={t('vectoChartName')} heightMap={500}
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

export default DashboardInfectionVectorMap;
