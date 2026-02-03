import { useTranslation } from "react-i18next";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Col, Form, Input, Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OpenLayersMap from "@ord-components/map/map";
import { CommuneDto, DistrictDto, ProvinceDto } from "@api/my-shop/index.defs";
import { Coordinate } from "recharts/types/util/types";
import utils from "@ord-core/utils/utils";
import { fromLonLat } from "ol/proj";
import { useEffect, useState } from "react";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import { useStore } from "@ord-store/index";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import { ImageUpload } from "@ord-components/image/imageUpload";
import { ImageDetail } from "@ord-components/image/imageDetail";

export const FeedbackCreateOrUpdateForm = () => {
    const { t } = useTranslation('feedback');
    const { feedbackStore: mainStore, sessionStore } = useStore();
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
            // districtCode: null,
            // districtName: null,
            // districtId: null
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
    // const setDistrict = (code: string, value: any) => {
    //     form.setFieldsValue({
    //         communeId: null,
    //         communeCode: null,
    //         communeName: null,
    //     })
    //     let data: DistrictDto = JSON.parse(JSON.stringify(value.data ?? {}));
    //     if (data) {
    //         form.setFieldsValue({
    //             districtName: data.fullName,
    //             districtCode: data.code,
    //         })
    //     } else {
    //         form.setFieldsValue({
    //             districtName: null,
    //             districtCode: null,
    //         })
    //     }
    // }
    const setWard = (code: string, value: any) => {
        let data: CommuneDto = JSON.parse(JSON.stringify(value.data ?? {}));
        if (data) {
            form.setFieldsValue({
                communeName: data.fullName,
                communeCode: data.code,
                communeId: data.id
            })

            getDefaultPosition(data.id);
        } else {
            form.setFieldsValue({
                communeName: null,
                communeCode: null,
                communeId: null
            })
        }
    }

    const setPosition = (coordinates: Coordinate) => {
        if (mode == 'viewDetail') return;
        if (!utils.isNullOrEmpty(coordinates)) {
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
                }
            })

            setDefaultPosition(coordinates);
        }
    }

    useEffect(() => {
        if (utils.isNullOrEmpty(form.getFieldValue('id'))) {
            getDefaultPosition(sessionStore.appSession.user?.communeId);
        } else {
            if (utils.isNotNull(form.getFieldValue('geometry')?.coordinates)) {
                setGeoJsonCommune({
                    type: "Feature",
                    geometry: {
                        type: "Point",
                        coordinates: fromLonLat(form.getFieldValue('geometry')?.coordinates)
                    }
                })

                if (utils.isNotNull(form.getFieldValue('geometry'))) {
                    setDefaultPosition(form.getFieldValue('geometry')?.coordinates);
                }
            } else {
                getDefaultPosition(form.getFieldValue('communeId'));
            }
        }
    }, [mode]);

    const getDefaultPosition = (communeId?: string) => {
        if (utils.isNotNull(communeId)) {
            communeStore.apiService().getById({ id: communeId || '' }).then((res: any) => {
                if (!utils.isNullOrEmpty(res)) {
                    if ((res.longitude || 0) > 0 && (res.latitude || 0) > 0) {
                        setDefaultPosition([res.longitude || 0, res.latitude || 0])
                    }
                }
            })
        }
    }

    return (<div>
        <Row gutter={16}>
            <ColSpanResponsive span={12}>
                <Row gutter={16}>

                    <ColSpanResponsive span={12}>
                        <FloatLabel required label={t('fullName')}>
                            <Form.Item name={'fullName'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                                <Input allowClear ref={firstFocusRef} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={12}>
                        <FloatLabel required label={t('feedbackDate')}>
                            <Form.Item name={'feedbackDate'} rules={[ValidateUtils.required]}>
                                <OrdDateInput ></OrdDateInput>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={8}>
                        <FloatLabel required label={t('Province')}>
                            <Form.Item name={'provinceCode'} rules={[ValidateUtils.required]}>
                                <OrdSelect onChange={setState} datasource={useSelectProvince('')} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    {/*<ColSpanResponsive span={8}>*/}
                    {/*    <FloatLabel required label={t('District')}>*/}
                    {/*        <Form.Item name={'districtCode'} rules={[ValidateUtils.required]}>*/}
                    {/*            <OrdSelect onChange={setDistrict}*/}
                    {/*                datasource={useSelectDistrict(Form.useWatch('provinceCode', form))} />*/}
                    {/*        </Form.Item>*/}
                    {/*    </FloatLabel>*/}
                    {/*</ColSpanResponsive>*/}
                    <ColSpanResponsive span={8}>
                        <FloatLabel required label={t('Commune')}>
                            <Form.Item name={'communeCode'} rules={[ValidateUtils.required]}>
                                <OrdSelect onChange={setWard} datasource={useSelectWard(Form.useWatch('provinceCode', form))} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>

                    <ColSpanResponsive span={24}>
                        <FloatLabel required label={t('address')}>
                            <Form.Item name={'address'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                                <Input.TextArea allowClear rows={2} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={24}>
                        <FloatLabel required label={t('content')}>
                            <Form.Item name={'content'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                                <Input.TextArea allowClear rows={2} />
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    {/* <Col span={6} className="flex-shrink-0">
                        <Form.Item name="documentIds">
                            <ImageDetail />
                        </Form.Item>
                    </Col> */}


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
            </ColSpanResponsive>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('position')}>
                    <OpenLayersMap onPointSelect={setPosition} zoom={15} defaultCenter={defaultPosition}
                        geoJsonPointData={geoJsonCommune} />
                </FloatLabel>
            </ColSpanResponsive>
        </Row>

    </div>)
}
