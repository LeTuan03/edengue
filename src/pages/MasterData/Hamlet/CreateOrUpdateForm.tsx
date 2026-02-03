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
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import { CommuneDto, DistrictDto, ProvinceDto } from "@api/my-shop/index.defs";
import OpenLayersMap from "@ord-components/map/map";
import React, { useEffect, useState } from "react";
import { Coordinate } from "ol/coordinate";
import Utils from "@ord-core/utils/utils";
import { fromLonLat } from "ol/proj";
import { useStore } from "@ord-store/index";

export const HamletCreateOrUpdateForm = () => {
    const { t } = useTranslation('hamlet');
    const { hamletStore: mainStore, sessionStore } = useStore();
    const { wardStore: communeStore } = useStore();
    const firstFocusRef = useAutoFocus();
    const form = Form.useFormInstance();
    const [defaultPosition, setDefaultPosition] = useState<number[]>([]);
    const [geoJsonCommune, setGeoJsonCommune] = useState<any>();
    const { mode } = mainStore.createOrUpdateModal;

    const setState = (code: string, value: any) => {
        form.setFieldsValue({
            communeId: null,
            communeCode: null,
            communeName: null,
            districtCode: null,
            districtName: null,
            districtId: null
        })
        let data: ProvinceDto = JSON.parse(JSON.stringify(value.data ?? {}));
        if (data) {
            form.setFieldsValue({
                provinceCode: data.code,
                provinceName: data.fullName,
            })
        } else {
            form.setFieldsValue({
                provinceCode: null,
                provinceName: null,
            })
        }
    }
    const setDistrict = (code: string, value: any) => {
        form.setFieldsValue({
            communeId: null,
            communeCode: null,
            communeName: null,
        })
        let data: DistrictDto = JSON.parse(JSON.stringify(value.data ?? {}));
        if (data) {
            form.setFieldsValue({
                districtName: data.fullName,
                districtCode: data.code,
            })
        } else {
            form.setFieldsValue({
                districtName: null,
                districtCode: null,
            })
        }
    }
    const setWard = (code: string, value: any) => {
        let data: CommuneDto = JSON.parse(JSON.stringify(value.data ?? {}));
        if (data) {
            form.setFieldsValue({
                communeName: data.fullName,   // Cập nhật lại communeName
                communeCode: data.code,
                communeId: data.id
            });

            getDefaultPosition(data.id); // Nếu cần, lấy vị trí của commune sau khi thay đổi
        } else {
            form.setFieldsValue({
                communeName: null,
                communeCode: null,
                communeId: null
            });
        }
    };


    const setPosition = (coordinates: Coordinate) => {
        if (!Utils.isNullOrEmpty(coordinates)) {
            const geometry = {
                type: "Point",
                coordinates: coordinates
            };

            form.setFieldsValue({
                geometry: geometry,
                longitude: coordinates[0],
                latitude: coordinates[1],
            });

            setGeoJsonCommune({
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
            } else {
                getDefaultPosition(form.getFieldValue('communeId'));
            }
        }
    }, [mode]);

    const getDefaultPosition = (communeId?: string) => {
        if (Utils.isNotNull(communeId)) {
            communeStore.apiService().getById({ id: communeId || '' }).then((res: any) => {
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
            {/*<ColSpanResponsive span={12}>*/}
            {/*    <FloatLabel required label={t('districtName')}>*/}
            {/*        <Form.Item name={'districtCode'} rules={[ValidateUtils.required]}>*/}
            {/*            <OrdSelect onChange={setDistrict}*/}
            {/*                datasource={useSelectDistrict(Form.useWatch('provinceCode', form))} />*/}
            {/*        </Form.Item>*/}
            {/*    </FloatLabel>*/}
            {/*</ColSpanResponsive>*/}
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('communeName')}>
                    <Form.Item name={'communeCode'} rules={[ValidateUtils.required]}>
                        <OrdSelect onChange={setWard} datasource={useSelectWard(Form.useWatch('provinceCode', form))} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('hamletCode')}>
                    <Form.Item name={'code'} rules={[ValidateUtils.required, ValidateUtils.maxLength(50)]}>
                        <OrdInputRegexText regex={RegexUtil.NumberOnly} allowClear
                            firstFocusRef={firstFocusRef}></OrdInputRegexText>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('hamletCodeName')}>
                    <Form.Item name={'codeName'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <OrdInputRegexText regex={RegexUtil.CodeNameRegex} allowClear autoFocus></OrdInputRegexText>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('hamletName')}>
                    <Form.Item name={'name'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <Input allowClear />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('hamletFullName')}>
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
                        geoJsonPointData={geoJsonCommune} />
                </div>
            </ColSpanResponsive>
            
            <Form.Item name={'longitude'} hidden />
            <Form.Item name={'latitude'} hidden />
            <Form.Item name={'provinceName'} hidden>
                <Input />
            </Form.Item>
            {/*<Form.Item name={'districtName'} hidden>*/}
            {/*    <Input />*/}
            {/*</Form.Item>*/}
            <Form.Item name={'communeId'} hidden>
                <Input />
            </Form.Item>
            <Form.Item name={'communeName'} hidden>
                <Input />
            </Form.Item>
            <Form.Item name={"geometry"} hidden>
                <Input />
            </Form.Item>
        </Row>
    </div>)
}
