import { ComboOptionDto } from "@api/index.defs";
import { LWithNs } from "@ord-core/language/lang.utils";
import _ from "lodash";
import DateUtil from "@ord-core/utils/date.util";
import dayjs from "dayjs";
import {
    FeatureDto,
    GeoJsonLineString,
    GeoJsonPolygon,
    InformationDigitalMapDto,
    Prediction,
    UserTypeEnum
} from "@api/my-shop/index.defs";
import { fromLonLat } from "ol/proj";
import { UserInformationDto } from "@ord-core/service-proxies/session/dto";
import MapUtils from "@ord-core/utils/map.utils";
import DOMPurify from "dompurify";

class Utils {
    toDate(arg0: any): Date | undefined {
        throw new Error("Method not implemented.");
    }

    isNullOrEmpty(input: any): boolean {
        return typeof input === 'undefined' || input === null || input === '';
    }

    isNotNull(input: any): boolean {
        return !this.isNullOrEmpty(input);
    }

    isEmptyOrWhiteSpace(d: string) {
        if (this.isNullOrEmpty(d)) {
            return true;
        }
        return ('' + d).match(/^ *$/) !== null;
    }

    toLowerCaseNonAccentVietnamese(str: string | null | undefined): string {
        if (!str) return "";
        if (this.isNullOrEmpty(str)) return str;

        return ("" + str)
            .toLowerCase()
            .replace(/[àáạảãâầấậẩẫăằắặẳẵ]/g, "a")
            .replace(/[èéẹẻẽêềếệểễ]/g, "e")
            .replace(/[ìíịỉĩ]/g, "i")
            .replace(/[òóọỏõôồốộổỗơờớợởỡ]/g, "o")
            .replace(/[ùúụủũưừứựửữ]/g, "u")
            .replace(/[ỳýỵỷỹ]/g, "y")
            .replace(/đ/g, "d")
            // Huyền, sắc, hỏi, ngã, nặng
            .replace(/[\u0300\u0301\u0303\u0309\u0323]/g, "")
            // Â, Ê, Ă, Ơ, Ư (dấu mũ, móc, ă)
            .replace(/[\u02C6\u0306\u031B]/g, "");
    }

    removeAccentVietnamese(arr: any[]) {
        let fts = '';
        if (arr && arr.length > 0) {
            arr.forEach(it => {
                fts = fts + ' ' + this.toLowerCaseNonAccentVietnamese(it);
            })
        }
        return fts;
    }

    mapCommonSelectOption(result: ComboOptionDto[], ns = '') {
        if (!result || result.length === 0) {
            return [];
        }
        if (ns != '') {
            result.forEach(it => {
                const l = new LWithNs(ns);
                it.displayName = l.l(it.displayName || '');
            });
        }
        return result.map(it => ({
            value: it.value,
            label: it.displayName,
            fts: this.toLowerCaseNonAccentVietnamese(it.displayName || ''),
            data: {
                ...it.data
            },
        }));
    }

    parseFloatWithFixed(value: number | undefined | null, fixed = 2) {
        if (!value) {
            return value;
        }
        return parseFloat(value.toFixed(fixed));
    }

    omitPagedResultCommon(body: any) {
        if (!body) {
            return body;
        }
        return _.omit(body, [
            'hotKeyScopeId',
            'extendResetTick',
            'isShowAdvanceSearch',
            'onSearchBeginning',
            'version'
        ]);
    }

    getTextLabel(fieldName: string) {
        const inputElement = document.getElementById(fieldName);
        debugger;
        const floatLabelElement = inputElement?.closest(".float-label");
        return floatLabelElement?.querySelector(".label.as-label")?.childNodes[0]?.textContent?.trim() || "";
    }

    getAge(birthdate: any) {
        const birthDate = new Date(birthdate);
        const today = new Date();

        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        const dayDiff = today.getDate() - birthDate.getDate();

        if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
            age--;
        }

        return age;
    };

    disableDate = (current: any) => {
        return DateUtil.disableAfter(current, dayjs(new Date())) || DateUtil.disableBefore(current, dayjs(new Date(1900, 0, 1)));
    }

    setRegionState = (code: string, value: any, form: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                regionId: data.id,
                regionCode: data?.code,
                regionName: data?.name,
                provinceId: null,
                provinceCode: null,
                provinceName: null,
                districtId: null,
                districtCode: null,
                districtName: null,
                communeId: null,
                communeCode: null,
                communeName: null,
                hamletId: null,
                hamletCode: null,
                hamletName: null,
            });
        } else {
            form.setFieldsValue({
                regionId: null,
                regionCode: null,
                regionName: null,
                provinceId: null,
                provinceCode: null,
                provinceName: null,
                districtId: null,
                districtName: null,
                communeId: null,
                communeCode: null,
                communeName: null,
                hamletId: null,
                hamletCode: null,
                hamletName: null,
            });
        }
    }

    setProvinceState = (code: string, value: any, form: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                provinceId: data.id,
                provinceCode: data?.code,
                provinceName: data?.name,
                districtId: null,
                districtCode: null,
                districtName: null,
                communeId: null,
                communeCode: null,
                communeName: null,
                hamletId: null,
                hamletCode: null,
                hamletName: null,
            });
        } else {
            form.setFieldsValue({
                provinceId: null,
                provinceCode: null,
                provinceName: null,
                districtId: null,
                districtName: null,
                communeId: null,
                communeCode: null,
                communeName: null,
                hamletId: null,
                hamletCode: null,
                hamletName: null,
            });
        }
    }

    setDistrictState = (code: string, value: any, form: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                districtId: data.id,
                districtCode: data?.code,
                districtName: data?.name,
                communeId: null,
                communeCode: null,
                communeName: null,
                hamletId: null,
                hamletCode: null,
                hamletName: null,
            });
        } else {
            form.setFieldsValue({
                districtId: null,
                districtCode: null,
                districtName: null,
                communeId: null,
                communeCode: null,
                communeName: null,
                hamletId: null,
                hamletCode: null,
                hamletName: null,
            });
        }
    }

    setCommuneState = (code: string, value: any, form: any) => {
        
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                communeId: data.id,
                communeCode: data.code,
                communeName: data.name || value?.label,
                hamletId: null,
                hamletCode: null,
                hamletName: null,
            });
        } else {
            form.setFieldsValue({
                communeId: null,
                communeCode: null,
                communeName: null,
                hamletId: null,
                hamletCode: null,
                hamletName: null,
            });
        }
    }

    setHamletState = (code: string, value: any, form: any) => {
        let data = JSON.parse(JSON.stringify(value?.data ?? {}));
        if (data) {
            form.setFieldsValue({
                hamletId: data.id,
                hamletCode: data.code,
                hamletName: data.name,
            });
        } else {
            form.setFieldsValue({
                hamletId: null,
                hamletCode: null,
                hamletName: null,
            });
        }
    }

    convertGeoJsonPoint(data: InformationDigitalMapDto) {
        let geoJsonPointList: any[] = [];

        data.listGeoJsonPoint?.forEach((item: FeatureDto) => {
            if (item.geometryPoint?.coordinates) {
                // @ts-ignore
                const doubleCoordinates = data.listGeoJsonPoint?.filter((it) => {
                    const coordsA = it.geometryPoint?.coordinates;
                    const coordsB = item.geometryPoint?.coordinates;
                    return this.isNotNull(coordsB) && this.isNotNull(coordsA)
                        && Array.isArray(coordsA) && Array.isArray(coordsB) &&
                        coordsA.length === coordsB.length &&
                        coordsA.every((val, index) => val === coordsB[index]);

                })?.length > 1;

                geoJsonPointList.push({
                    type: "Feature",
                    geometry: {
                        type: "Point",
                        coordinates: doubleCoordinates ? fromLonLat(MapUtils.jitter(item.geometryPoint.coordinates)) : fromLonLat(item.geometryPoint.coordinates)
                    },
                    properties: item.properties
                });
            }
        });
        return geoJsonPointList;
    }

    convertGeoJsonPolygon(data: any) {
        let geoJsonPolygonList: any[] = [];
        data.listGeoJsonPolygon?.forEach((item: FeatureDto) => {
            if (item.geometryPolygon?.coordinates) {
                geoJsonPolygonList.push({
                    type: "Feature",
                    geometry: {
                        type: "Polygon",
                        coordinates:
                            item.geometryPolygon.coordinates.map((lineString: GeoJsonLineString) => {
                                return lineString.coordinates?.map(point => [point.x, point.y]);
                            })
                    },
                    properties: item.properties
                });
            } else if (item.geometryMultiPolygon?.coordinates) {
                geoJsonPolygonList.push({
                    type: "Feature",
                    geometry: {
                        type: "MultiPolygon",
                        coordinates: item.geometryMultiPolygon?.coordinates.map((polygon: GeoJsonPolygon) =>
                            polygon?.coordinates?.map((ring: GeoJsonLineString) =>
                                ring.coordinates?.map((point: any) => [point.x, point.y])
                            )
                        )
                    },
                    properties: item.properties
                });
            }
        });

        const listCode = geoJsonPolygonList.map((item: FeatureDto) => {
            return item.properties?.code;
        })

        let listHoangSa: any[] = MapUtils.hoangSaTruongSaPolygon();
        if (listCode?.length > 0) {
            listHoangSa = MapUtils.hoangSaTruongSaPolygon().filter((item: any) => {
                return listCode.indexOf(item.properties?.code) === -1;
            })
        }
        geoJsonPolygonList = [...geoJsonPolygonList, ...listHoangSa]
        return geoJsonPolygonList;
    }

    getFieldNotRestByUser(user: UserInformationDto | undefined): string[] {
        switch (user?.userType) {
            case UserTypeEnum.COMMUNE: {
                return ["provinceId", "provinceCode", "districtId", "districtCode", "communeId", "communeCode"];
            }
            case UserTypeEnum.DISTRICT: {
                return ["provinceId", "provinceCode", "districtId", "districtCode"];
            }
            case UserTypeEnum.PROVINCE: {
                return ["provinceId", "provinceCode"];
            }
        }

        return [];
    }

    generateSlug = (title: string) => {
        if (this.isNullOrEmpty(title)) {
            return '';
        }

        title = this.toLowerCaseNonAccentVietnamese(title.slice(0, 100));
        return title.replace(/[^a-z0-9\s-]/g, "")
            .trim()
            .replace(/\s+/g, "-");
    };

    getRiskLevel(item?: Prediction) {
        if (this.isNullOrEmpty(item) || !item) {
            return '';
        }

        if ((item.risk_abs || 0) >= (item.high_risk_threshold || 0) && (item.risk_zcore_value || 0) >= (item.high_risk_threshold || 0)) {
            return 'High';
        } else if ((item.risk_abs || 0) < (item.high_risk_threshold || 0) && (item.risk_zcore_value || 0) < (item.high_risk_threshold || 0)) {
            return "Low";
        } else {
            return 'Moderate';
        }
    }

    getDuration(value: number) {
        if (!value && value !== 0) return "";

        const minutes = Math.floor(value / (1000 * 60));
        const seconds = Math.floor((value % (1000 * 60)) / 1000);
        const milliseconds = value % 1000;

        return [
            minutes > 0 ? `${minutes} phút` : null,
            seconds > 0 ? `${seconds} giây` : null,
            `${milliseconds} ms`
        ].filter(Boolean).join(' ');
    }

    randomString(length = 12): string {
        const array = new Uint8Array(length);
        crypto.getRandomValues(array);
        return Array.from(array, (b) => b.toString(16).padStart(2, '0')).join('');
    }

    secureRandom() {
        const array = new Uint32Array(1);
        crypto.getRandomValues(array);
        return array[0] / (0xFFFFFFFF + 1);
    }

    sanitizeHtml(dirty: string) {
        if(this.isNullOrEmpty(dirty))
        {
            return '';
        }

        return DOMPurify.sanitize(dirty, {
            ALLOWED_TAGS: ["b", "i", "em", "strong", "a", "p", "br", "ul", "li", "img"],
            ALLOWED_ATTR: ["href", "title", "target", "style", "src", "alt"],
        });
    }
}

export default new Utils();
