import React, { useMemo, useState } from "react";
import { Form, Input, Button, Row, Col } from "antd";
import "./HomeStyles.scss";
import OpenLayersMap from "@ord-components/map/map";
import utils from "@ord-core/utils/utils";
import { Coordinate } from "ol/coordinate";
import { fromLonLat } from "ol/proj";
import { CommuneDto, DistrictDto, ProvinceDto } from "@api/my-shop/index.defs";
import { useStore } from "@ord-store/index";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import { FeedbackApiResourceService } from "@api/my-shop/FeedbackApiResourceService";
import uiUtils from "@ord-core/utils/ui.utils";
import { useTranslation } from "react-i18next";
import FloatLabel from "@ord-components/forms/FloatLabel";
import ValidateUtils from "@ord-core/utils/validate.utils";
import DateUtil from "@ord-core/utils/date.util";
import dayjs from "dayjs";

// ================== Reverse geocoding (FE-only) ==================
const reverseGeocodeOSM = async (lon: number, lat: number) => {
  const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&accept-language=vi&addressdetails=1`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Reverse geocode failed");
  return res.json();
};

const pickCommuneName = (a: any) =>
  a?.ward || a?.suburb || a?.village || a?.town || a?.hamlet || a?.quarter || a?.municipality;
const pickDistrictName = (a: any) =>
  a?.district || a?.county || a?.city_district || a?.town || a?.city;
const pickProvinceName = (a: any) => a?.province || a?.state || a?.region;

const normalize = (s?: string) =>
  (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/\b(tinh|thanh pho|tp|tx|thi xa|quan|huyen|phuong|xa|thi tran)\b\s*/g, "")
    .replace(/\s+/g, " ")
    .trim();

// Trích options từ datasource của OrdSelect (tuỳ dự án, đổi field nếu khác)
function extractOptions(ds: any): Array<{ label: string; value: string; data?: any }> {
  if (!ds) return [];
  if (Array.isArray(ds)) return ds;
  if (Array.isArray(ds?.options)) return ds.options;
  if (Array.isArray(ds?.data)) return ds.data;
  return [];
}

// Tìm option theo tên (so sánh label & data.fullName, bỏ dấu/tiền tố)
function findByName(
  ds: any,
  rawName?: string
): { label: string; value: string; data?: any } | undefined {
  if (!rawName) return undefined;
  const target = normalize(rawName);
  const opts = extractOptions(ds);
  return opts.find((o) => {
    const label = normalize(o?.label);
    const fullName = normalize(o?.data?.fullName);
    return label === target || fullName === target;
  });
}

// ================================================================

const ReportForm = () => {
  const [form] = Form.useForm();
  const { t } = useTranslation("feedback");
  const [defaultPosition, setDefaultPosition] = useState<number[]>([]);
  const [geoJsonCommune, setGeoJsonCommune] = useState<any>();
  const { wardStore: communeStore } = useStore();

  // LẤY DATASOURCE CHO 3 SELECT (để có options mà map theo tên)
  const provinceDs = useSelectProvince("");
  const provinceCode = Form.useWatch("provinceCode", form);
  const districtDs = useSelectDistrict(provinceCode);
  // const districtCode = Form.useWatch("districtCode", form);
  const wardDs = useSelectWard(provinceCode);

  const handleSubmit = async (values: any) => {
    try {
      uiUtils.setBusy();
      const ret = await FeedbackApiResourceService.create({ body: values });
      if (ret.isSuccessful) {
        uiUtils.showSuccess(t("addNewSuccess"));
        form.resetFields();
      } else {
        uiUtils.showError(ret.errorTranslate);
      }
    } catch (error) {
      uiUtils.showCatchError(error);
    } finally {
      uiUtils.clearBusy();
    }
  };

  const setState = (code: string, value: any) => {
    form.setFieldsValue({
      communeId: null,
      communeCode: null,
      communeName: null,
      districtCode: null,
      districtName: null,
      districtId: null,
    });
    const data: ProvinceDto = JSON.parse(JSON.stringify(value?.data ?? {}));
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
  };

  const setDistrict = (code: string, value: any) => {
    form.setFieldsValue({
      communeId: null,
      communeCode: null,
      communeName: null,
    });
    const data: DistrictDto = JSON.parse(JSON.stringify(value?.data ?? {}));
    if (data) {
      form.setFieldsValue({
        districtId: data.id,
        districtName: data.fullName,
        districtCode: data.code,
      });
    } else {
      form.setFieldsValue({
        districtId: null,
        districtName: null,
        districtCode: null,
      });
    }
  };

  const setWard = (code: string, value: any) => {
    const data: CommuneDto = JSON.parse(JSON.stringify(value?.data ?? {}));
    if (data) {
      form.setFieldsValue({
        communeName: data.fullName,
        communeCode: data.code,
        communeId: data.id,
      });
      getDefaultPosition(data.id);
    } else {
      form.setFieldsValue({
        communeName: null,
        communeCode: null,
        communeId: null,
      });
    }
  };

  const getDefaultPosition = (communeId?: string) => {
    if (utils.isNotNull(communeId)) {
      communeStore
        .apiService()
        .getById({ id: communeId || "" })
        .then((res: any) => {
          if (!utils.isNullOrEmpty(res)) {
            if ((res.longitude || 0) > 0 && (res.latitude || 0) > 0) {
              setDefaultPosition([res.longitude || 0, res.latitude || 0]);
            }
          }
        });
    }
  };

  
  const setPosition = async (coordinates: Coordinate) => {
    if (utils.isNullOrEmpty(coordinates)) return;

    const [lon, lat] = coordinates as [number, number];

    try {
      uiUtils.setBusy();
      const osm = await reverseGeocodeOSM(lon, lat);
      const addr = osm?.address || {};

      const rawProvince = pickProvinceName(addr);
      const rawDistrict = pickDistrictName(addr);
      const rawCommune = pickCommuneName(addr);

      const pOpt = findByName(provinceDs, rawProvince);

      if (pOpt) {
       
        form.setFieldsValue({
          provinceCode: pOpt.value,
          provinceId: pOpt.data?.id ?? null,
          provinceName: pOpt.data?.fullName ?? pOpt.label ?? rawProvince ?? null,

      
          districtCode: null,
          districtId: null,
          districtName: null,
          communeCode: null,
          communeId: null,
          communeName: null,
        });

        await new Promise((r) => setTimeout(r, 0));

      
        const dOpt = findByName(districtDs, rawDistrict);
        if (dOpt) {
          form.setFieldsValue({
            districtCode: dOpt.value,
            districtId: dOpt.data?.id ?? null,
            districtName: dOpt.data?.fullName ?? dOpt.label ?? rawDistrict ?? null,

          
            communeCode: null,
            communeId: null,
            communeName: null,
          });

      
          await new Promise((r) => setTimeout(r, 0));

   
          const wOpt = findByName(wardDs, rawCommune);
          if (wOpt) {
            form.setFieldsValue({
              communeCode: wOpt.value,
              communeId: wOpt.data?.id ?? null,
              communeName: wOpt.data?.fullName ?? wOpt.label ?? rawCommune ?? null,
            });
          } else {
         
            form.setFieldsValue({
              communeCode: null,
              communeId: null,
              communeName: rawCommune || null,
            });
          }
        } else {
        
          form.setFieldsValue({
            districtCode: null,
            districtId: null,
            districtName: rawDistrict || null,
            communeCode: null,
            communeId: null,
            communeName: rawCommune || null,
          });
        }
      } else {
     
        form.setFieldsValue({
          provinceCode: null,
          provinceId: null,
          provinceName: rawProvince || null,
          districtCode: null,
          districtId: null,
          districtName: rawDistrict || null,
          communeCode: null,
          communeId: null,
          communeName: rawCommune || null,
        });
      }

    
      form.setFieldsValue({
        address: osm?.display_name || form.getFieldValue("address") || "",
      });
    } catch (e) {
      console.warn("Reverse geocode error", e);
    } finally {
      uiUtils.clearBusy();
    }

    
    const geometry = { type: "Point", coordinates: [lon, lat] };
    form.setFieldsValue({ geometry });

    setGeoJsonCommune({
      type: "Feature",
      geometry: { type: "Point", coordinates: fromLonLat([lon, lat]) },
    });

    setDefaultPosition([lon, lat]);
  };

  const disableDate = (current: any) => {
    return DateUtil.disableBefore(current, dayjs(new Date()));
  };

  return (
    <div className="report-container">
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <h1 className="page-title">{t("landingPageTitle1")}</h1>

        <Row gutter={12} className="section-form-home" justify="center" align="top">
          <Col xs={24} md={12}>
            <div className="form-home feedback-left">
              <Row gutter={12}>
                <Col xs={24} md={12}>
                  <FloatLabel required label={t("fullName")}>
                    <Form.Item
                      name="fullName"
                      rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}
                    >
                      <Input placeholder={t("fullNamePlaceholder")} />
                    </Form.Item>
                  </FloatLabel>
                </Col>
                <Col xs={24} md={12}>
                  <FloatLabel required label={t("feedbackDate")}>
                    <Form.Item name="feedbackDate" rules={[ValidateUtils.required]}>
                      <OrdDateInput disabledDate={(current) => disableDate(current)} />
                    </Form.Item>
                  </FloatLabel>
                </Col>
              </Row>

              <Row gutter={16} style={{ marginBottom: 10 }}>
                <Col xs={24} md={12}>
                  <FloatLabel required label={t("province")}>
                    <Form.Item name="provinceCode" rules={[ValidateUtils.required]}>
                      <OrdSelect onChange={setState} datasource={provinceDs} allowClear />
                    </Form.Item>
                  </FloatLabel>
                </Col>
                {/*<Col xs={24} md={8}>*/}
                {/*  <FloatLabel required label={t("district")}>*/}
                {/*    <Form.Item name="districtCode" rules={[ValidateUtils.required]}>*/}
                {/*      <OrdSelect*/}
                {/*        onChange={setDistrict}*/}
                {/*        allowClear*/}
                {/*        datasource={districtDs}*/}
                {/*      />*/}
                {/*    </Form.Item>*/}
                {/*  </FloatLabel>*/}
                {/*</Col>*/}
                <Col xs={24} md={12}>
                  <FloatLabel required label={t("commune")}>
                    <Form.Item name="communeCode" rules={[ValidateUtils.required]}>
                      <OrdSelect allowClear onChange={setWard} datasource={wardDs} />
                    </Form.Item>
                  </FloatLabel>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col xs={24}>
                  <FloatLabel required label={t("address")}>
                    <Form.Item
                      name="address"
                      rules={[ValidateUtils.required, ValidateUtils.maxLength(512)]}
                    >
                      <Input placeholder={t("addressPlaceholder")} />
                    </Form.Item>
                  </FloatLabel>
                </Col>
                <Col xs={24}>
                  <FloatLabel required label={t("content")}>
                    <Form.Item
                      name="content"
                      rules={[ValidateUtils.required, ValidateUtils.maxLength(1024)]}
                    >
                      <Input.TextArea placeholder={t("contentPlaceholder")} rows={4} />
                    </Form.Item>
                  </FloatLabel>
                </Col>
              </Row>
            </div>
          </Col>

          <Col xs={24} md={12} className="map-col">
            <div className="map-note">{t("landingPageTitle2")}</div>

            <div className="map-wrap">
              <OpenLayersMap
                onPointSelect={setPosition}
                zoom={15}
                defaultCenter={defaultPosition}
                geoJsonPointData={geoJsonCommune}
                height={"360px"}
              />
            </div>

            <Form.Item className="submit-under-map">
              <Button type="primary" htmlType="submit" size="large" className="send-btn">
                {t("landingPageSend")} <span className="arrow">→</span>
              </Button>
            </Form.Item>
          </Col>
        </Row>

        {/* Hidden fields */}
        <Form.Item name={"provinceName"} hidden />
        {/*<Form.Item name={"districtName"} hidden />*/}
        <Form.Item name={"provinceId"} hidden />
        {/*<Form.Item name={"districtId"} hidden />*/}
        <Form.Item name={"communeId"} hidden />
        <Form.Item name={"communeName"} hidden />
        <Form.Item name={"geometry"} hidden />
      </Form>
    </div>
  );
};

export default ReportForm;
