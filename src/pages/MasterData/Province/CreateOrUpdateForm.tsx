import { useTranslation } from "react-i18next";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Form, Input, Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdInputRegexText from "@ord-components/forms/OrdInputRegexText";
import RegexUtil from "@ord-core/utils/regex.util";
import { useEffect, useState } from "react";
import utils from "@ord-core/utils/utils";
import { Coordinate } from "ol/coordinate";
import { fromLonLat } from "ol/proj";
import OpenLayersMap from "@ord-components/map/map";

export const ProvinceCreateOrUpdateForm = () => {
    const { t } = useTranslation('province');
    const firstFocusRef = useAutoFocus();
    const form = Form.useFormInstance();

    const [defaultPosition, setDefaultPosition] = useState<number[]>([]);
    const [geoJsonProvince, setGeoJsonProvince] = useState<any>();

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

    const setPosition = (coordinates: Coordinate) => {
        if (!utils.isNullOrEmpty(coordinates)) {
            form.setFieldsValue({
                geometry: {
                    type: "Point",
                    coordinates
                },
                longitude: coordinates[0],
                latitude: coordinates[1]
            });
            updateMapState(coordinates);
        }
    };

    return (<div>
        <Row gutter={16}>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('provinceCode')}>
                    <Form.Item name={'code'} rules={[ValidateUtils.required, ValidateUtils.maxLength(50)]}>
                        <OrdInputRegexText regex={RegexUtil.NumberOnly} allowClear firstFocusRef={firstFocusRef}></OrdInputRegexText>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('provinceCodeName')}>
                    <Form.Item name={'codeName'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <OrdInputRegexText regex={RegexUtil.CodeNameRegex} allowClear autoFocus></OrdInputRegexText>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('provinceName')}>
                    <Form.Item name={'name'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <Input allowClear />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('provinceFullName')}>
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
                    <OpenLayersMap
                        onPointSelect={setPosition}
                        zoom={15}
                        defaultCenter={defaultPosition}
                        geoJsonPointData={geoJsonProvince}
                    />
                </div>
            </ColSpanResponsive>

            {/* Hidden fields */}
            <Form.Item name={'longitude'} hidden />
            <Form.Item name={'latitude'} hidden />
            <Form.Item name="geometry" hidden>
                <Input />
            </Form.Item>

        </Row>
    </div>)
}
