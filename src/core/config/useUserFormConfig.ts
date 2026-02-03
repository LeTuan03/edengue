import {useEffect} from 'react';
import {EnumReportCaseSummaryDtoLevel, UserTypeEnum} from "@api/my-shop/index.defs";
import {useStore} from "@ord-store/index";

const useUserMapConfig = function ({
                                       form,
                                       setDisableRegion,
                                       setDisableProvince,
                                       setDisableDistrict,
                                       setDisableCommune,
                                       setZoomMap,
                                       setDefaultPosition
                                   }: {
    form: any,
    setDisableRegion: any,
    setDisableProvince: any,
    setDisableDistrict?: any,
    setDisableCommune?: any,
    setZoomMap?: any,
    setDefaultPosition?: any
}) {
    const {sessionStore} = useStore();
    useEffect(() => {
        const user = sessionStore?.appSession?.user;
        if (!user) return;

        const userConfig: any = {
            [UserTypeEnum.COMMUNE]: {
                disableFields: {region: true, province: true, district: true, commune: true},
                formValues: {
                    year: new Date().getFullYear(),
                    regionId: user?.regionId,
                    regionCode: user?.regionCode,
                    regionName: user?.regionName,
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,
                    provinceName: user?.provinceName,
                    // districtId: user?.districtId,
                    // districtCode: user?.districtCode,
                    // districtName: user?.districtName,
                    communeId: user?.communeId,
                    communeCode: user?.communeCode,
                    communeName: user?.communeName,
                    level: EnumReportCaseSummaryDtoLevel.COMMUNE
                },
                zoomLevel: 13.6
            },
            [UserTypeEnum.DISTRICT]: {
                disableFields: {region: true, province: true, district: true, commune: false},
                formValues: {
                    regionId: user?.regionId,
                    regionCode: user?.regionCode,
                    regionName: user?.regionName,
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,
                    provinceName: user?.provinceName,
                    // districtId: user?.districtId,
                    // districtCode: user?.districtCode,
                    // districtName: user?.districtName,
                    level: EnumReportCaseSummaryDtoLevel.DISTRICT
                },
                zoomLevel: 11.6
            },
            [UserTypeEnum.PROVINCE]: {
                disableFields: {region: true, province: true, district: false, commune: false},
                formValues: {
                    regionId: user?.regionId,
                    regionCode: user?.regionCode,
                    regionName: user?.regionName,
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,
                    provinceName: user?.provinceName,
                    level: EnumReportCaseSummaryDtoLevel.PROVINCE
                },
                zoomLevel: 9.6
            },
            [UserTypeEnum.COUNTRY]: {
                disableFields: {region: false, province: false, district: false, commune: false},
                formValues: {
                    regionId: user?.regionId,
                    regionCode: user?.regionCode,
                    regionName: user?.regionName,
                    level: EnumReportCaseSummaryDtoLevel.COUNTRY
                },
                zoomLevel: 9.6
            },
            default: {
                disableFields: {region: false, province: false, district: false, commune: false},
                formValues: {},
                zoomLevel: 7
            }
        };

        const config = userConfig[user.userType] || userConfig.default;

        setDisableRegion(config.disableFields.region);
        setDisableProvince(config.disableFields.province);
        // setDisableDistrict(config.disableFields.district);

        if (setDisableCommune) {
            setDisableCommune(config.disableFields.commune);
        }

        form.setFieldsValue(config.formValues);

        if (setZoomMap) {
            setZoomMap(config.zoomLevel);
        }

        if (setDefaultPosition && (user.longitude || 0) > 0) {
            setDefaultPosition([user.longitude, user.latitude]);
        }
    }, [form, sessionStore, setDisableProvince, setDisableDistrict, setDisableCommune, setZoomMap, setDefaultPosition]);
};

export default useUserMapConfig;
