import { useTranslation } from "react-i18next";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Form, Input, Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import OrdInputRegexText from "@ord-components/forms/OrdInputRegexText";
import RegexUtil from "@ord-core/utils/regex.util";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { ProvinceDto } from "@api/my-shop/index.defs";
import { useStore } from "@ord-store/index";
import { useEffect, useState } from "react";
import utils from "@ord-core/utils/utils";
import { fromLonLat } from "ol/proj";
import Utils from "@ord-core/utils/utils";
import OpenLayersMap from "@ord-components/map/map";
import { Coordinate } from "ol/coordinate";


export const DistrictCreateOrUpdateForm = () => {
    const { t } = useTranslation('district');
    const firstFocusRef = useAutoFocus();
    const form = Form.useFormInstance();
    const { provinceStore: mainStore, sessionStore } = useStore();
    const { mode } = mainStore.createOrUpdateModal;
    const { provinceStore: provinceStore } = useStore();
    const [defaultPosition, setDefaultPosition] = useState<number[]>([]);
    const [geoJsonProvince, setGeoJsonProvince] = useState<any>();

    const setState = (code: string, value: any) => {
        let data: ProvinceDto = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                provinceId: data.id,
                provinceName: data.fullName
            });
            getDefaultPosition(data.id);
        } else {
            form.setFieldsValue({
                provinceId: '',
                provinceName: '',
            });
        }
    }

    useEffect(() => {
        const geometry = form.getFieldValue('geometry');
        const longitude = form.getFieldValue('longitude');
        const latitude = form.getFieldValue('latitude');

        // Ưu tiên dùng geometry nếu có
        if (utils.isNotNull(geometry?.coordinates)) {
            const coords = geometry.coordinates;
            updateMapState(coords);
        }
        // Fallback nếu chỉ có longitude/latitude
        else if (longitude && latitude) {
            const coords: Coordinate = [longitude, latitude];
            updateMapState(coords);

            // Đồng bộ vào form nếu thiếu geometry
            form.setFieldsValue({
                geometry: {
                    type: "Point",
                    coordinates: coords
                }
            });
        }
    }, []);
    
    const updateMapState = (coordinates: Coordinate) => {
        setDefaultPosition(coordinates);
        setGeoJsonProvince({
            type: "Feature",
            geometry: {
                type: "Point",
                coordinates: fromLonLat(coordinates),
            },
        });
    };

    useEffect(() => {
        if (Utils.isNullOrEmpty(form.getFieldValue('id'))) {
            getDefaultPosition(sessionStore.appSession.user?.provinceId);
        } else {
            if (Utils.isNotNull(form.getFieldValue('geometry')?.coordinates)) {
                setGeoJsonProvince({
                    type: "Feature",
                    geometry: {
                        type: "Point",
                        coordinates: fromLonLat(form.getFieldValue('geometry')?.coordinates)
                    }
                })

                if (Utils.isNotNull(form.getFieldValue('geometry'))) {
                    setDefaultPosition(form.getFieldValue('geometry')?.coordinates);
                }
            } else {
                getDefaultPosition(form.getFieldValue('provinceId'));
            }
        }
    }, [mode]);

    const setPosition = (coordinates: Coordinate) => {
        if (!utils.isNullOrEmpty(coordinates)) {
            form.setFieldsValue({
                geometry: {
                    type: "Point",
                    coordinates: coordinates
                },
                longitude: coordinates[0],
                latitude: coordinates[1],
            });

            setGeoJsonProvince({
                type: "Feature",
                geometry: {
                    type: "Point",
                    coordinates: fromLonLat(coordinates)
                }
            });

            setDefaultPosition(coordinates);
        }
    }

    const getDefaultPosition = (provinceId?: string) => {
        if (Utils.isNotNull(provinceId)) {
            provinceStore.apiService().getById({ id: provinceId || '' }).then((res: any) => {
                if (!Utils.isNullOrEmpty(res)) {
                    if ((res.longitude || 0) > 0 && (res.latitude || 0) > 0) {
                        const coordinates = [res.longitude, res.latitude];
                        setDefaultPosition(coordinates);
                        form.setFieldsValue({
                            geometry: {
                                type: "Point",
                                coordinates: coordinates
                            }
                        });
                    }
                }
            });
        }
    }

    return (<div>
        <Row gutter={16}>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('provinceName')}>
                    <Form.Item name={'provinceCode'} rules={[ValidateUtils.required]}>
                        <OrdSelect onChange={setState} datasource={useSelectProvince('')} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('districtCode')}>
                    <Form.Item name={'code'}
                        rules={[ValidateUtils.required, ValidateUtils.maxLength(50)]}>
                        <OrdInputRegexText regex={RegexUtil.NumberOnly} allowClear
                            firstFocusRef={firstFocusRef}></OrdInputRegexText>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('districtCodeName')}>
                    <Form.Item name={'codeName'}
                        rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <OrdInputRegexText regex={RegexUtil.CodeNameRegex} allowClear autoFocus></OrdInputRegexText>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('districtName')}>
                    <Form.Item name={'name'}
                        rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <Input allowClear />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('districtFullName')}>
                    <Form.Item name={'fullName'}
                        rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <Input allowClear />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>

            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('totalPopulation')}>
                    <Form.Item
                        name="totalPopulation"
                        rules={[
                            {
                                required: true,
                                message: t('common:required'),
                                type: 'number',
                                transform: (value) => {
                                    // Convert từ chuỗi sang số hoặc undefined để tránh trim lỗi
                                    if (typeof value === 'string' && value.trim() === '') return undefined;
                                    return value ? Number(value) : undefined;
                                },
                            },
                            {
                                validator: (_, value) => {
                                    if (value && value.toString().length > 50) {
                                        return Promise.reject(t('common:maxLength', { max: 50 }));
                                    }
                                    return Promise.resolve();
                                },
                            },
                        ]}
                    >
                        <OrdInputRegexText regex={RegexUtil.NumberOnly} allowClear />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>


            <ColSpanResponsive span={24}>
                <div>
                    <h1>OpenLayers Click to Get Position</h1>
                    <OpenLayersMap onPointSelect={setPosition} zoom={15} defaultCenter={defaultPosition}
                        geoJsonPointData={geoJsonProvince} />
                </div>
            </ColSpanResponsive>


            <Form.Item name={'longitude'} hidden />
            <Form.Item name={'latitude'} hidden />
            <Form.Item name={'provinceId'} hidden>
                <Input />
            </Form.Item>
            <Form.Item name={'provinceName'} hidden>
                <Input />
            </Form.Item>
            <Form.Item name={'geometry'} hidden>
                <Input />
            </Form.Item>
        </Row>
    </div>)
}
