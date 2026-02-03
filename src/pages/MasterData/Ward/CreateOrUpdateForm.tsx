import { useTranslation } from "react-i18next";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import { Form, Input, Row } from "antd";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import OrdInputRegexText from "@ord-components/forms/OrdInputRegexText";
import RegexUtil from "@ord-core/utils/regex.util";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { DistrictDto, ProvinceDto } from "@api/my-shop/index.defs";

import { Coordinate } from "ol/coordinate";
import { useEffect, useState } from "react";
import { useStore } from "@ord-store/index";
import { fromLonLat } from "ol/proj";
import Utils from "@ord-core/utils/utils";
import utils from "@ord-core/utils/utils";
import OpenLayersMap from "@ord-components/map/map";
export const WardCreateOrUpdateForm = () => {
    const { t } = useTranslation('ward');
    const firstFocusRef = useAutoFocus();
    const form = Form.useFormInstance();
    const { wardStore: mainStore, sessionStore } = useStore();
    const { districtStore: districtStore } = useStore();
    const [defaultPosition, setDefaultPosition] = useState<number[]>([]);
    const [geoJsonWard, setGeoJsonWard] = useState<any>();
    const { mode } = mainStore.createOrUpdateModal;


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
        setGeoJsonWard({
            type: "Feature",
            geometry: {
                type: "Point",
                coordinates: fromLonLat(coordinates),
            },
        });
    };

    const setState = (code: string, value: any) => {
        // Reset district info when province changes
        form.setFieldsValue({
            districtCode: null,
            districtName: null,
            districtId: null
        });

        let data: ProvinceDto = JSON.parse(JSON.stringify(value?.data ?? {}));
        
        if (data) {
            form.setFieldsValue({
                provinceId: data.id,
                provinceCode: data.code,
                provinceName: data.fullName,
            });
        } else {
            form.setFieldsValue({
                provinceId: null,
                provinceCode: null,
                provinceName: null,
            });
        }
    }
    const setDistrict = (code: string, value: any) => {
        let data: DistrictDto = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                districtId: data.id,
                districtName: data.fullName,
                districtCode: data.code,
            });
            getDefaultPosition(data.id);
        } else {
            form.setFieldsValue({
                districtId: null,
                districtName: null,
                districtCode: null,
            });
        }
    }

    const setPosition = (coordinates: Coordinate) => {
        if (!utils.isNullOrEmpty(coordinates)) {
            const geometry = {
                type: "Point",
                coordinates: coordinates
            };

            form.setFieldsValue({
                geometry: geometry,
                longitude: coordinates[0],
                latitude: coordinates[1],
            });

            setGeoJsonWard({
                type: "Feature",
                geometry: {
                    type: "Point",
                    coordinates: fromLonLat(coordinates)
                }
            })

            setDefaultPosition(coordinates);
        }
    }

    useEffect(() => {
        if (Utils.isNullOrEmpty(form.getFieldValue('id'))) {
            getDefaultPosition(sessionStore.appSession.user?.districtId);
        } else {
            if (Utils.isNotNull(form.getFieldValue('geometry')?.coordinates)) {
                setGeoJsonWard({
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
                getDefaultPosition(form.getFieldValue('districtId'));
            }
        }
    }, [mode]);


    const getDefaultPosition = (districtId?: string) => {
        if (Utils.isNotNull(districtId)) {
            districtStore.apiService().getById({ id: districtId || '' }).then((res: any) => {
                if (!Utils.isNullOrEmpty(res)) {
                    // Nếu có vị trí dữ liệu từ API, cập nhật lại vị trí mặc định
                    if ((res.longitude || 0) > 0 && (res.latitude || 0) > 0) {
                        setDefaultPosition([res.longitude || 0, res.latitude || 0])
                        form.setFieldsValue({
                            // Cập nhật lại các trường trong form
                            geometry: {
                                type: "Point",
                                coordinates: [res.longitude, res.latitude]
                            }
                        });
                    }
                }
            })
        }
    }

    return (<div>
        <Row gutter={16}>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('provinceName')}>
                    <Form.Item name={'provinceCode'} rules={[ValidateUtils.required]}>
                        <OrdSelect onChange={setState} datasource={useSelectProvince('')} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('districtName')}>
                    <Form.Item name={'districtCode'} rules={[ValidateUtils.required]}>
                        <OrdSelect onChange={setDistrict} datasource={useSelectDistrict(Form.useWatch('provinceCode', form))} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('communeCode')}>
                    <Form.Item name={'code'} rules={[ValidateUtils.required, ValidateUtils.maxLength(50)]}>
                        <OrdInputRegexText regex={RegexUtil.NumberOnly} allowClear firstFocusRef={firstFocusRef}></OrdInputRegexText>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('communeCodeName')}>
                    <Form.Item name={'codeName'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <OrdInputRegexText regex={RegexUtil.CodeNameRegex} allowClear autoFocus></OrdInputRegexText>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('communeName')}>
                    <Form.Item name={'name'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <Input allowClear />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('communeFullName')}>
                    <Form.Item name={'fullName'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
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
                        geoJsonPointData={geoJsonWard} />
                </div>
            </ColSpanResponsive>

            <Form.Item name={'longitude'} hidden />
            <Form.Item name={'latitude'} hidden />
            <Form.Item name={'provinceName'} hidden />
            <Form.Item name={'provinceId'} hidden />
            <Form.Item name={'districtName'} hidden />
            <Form.Item name={'districtId'} hidden />
            <Form.Item name={"geometry"} hidden>
                <Input />
            </Form.Item>

        </Row>
    </div>)
}
