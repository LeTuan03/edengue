import {UtilsForecast} from "@pages/EarlyForecastInformation/utilsForecast";

export const LAYER_KEYS = {
    DISTRICT: "district",
    COMMUNE: "commune",
};

export interface DistrictLayerConfig {
    layerId: string;
    url: string;
    date: string;
    horizon: number;
    p_threshold: number;
    t_threshold: number;
    method: number;
    boundary: boolean;
    boundary_url: string;
    visible: boolean;
    provinceId: string;
    districtId: string;
}

export const defaultDistrictConfig: DistrictLayerConfig = {
    layerId: LAYER_KEYS.DISTRICT,
    url: UtilsForecast.API_BASE_URL + "/intervention/districts",
    date: `${new Date(new Date().getFullYear(), new Date().getMonth() + 2, 1).getFullYear()}-${String(new Date(new Date().getFullYear(), new Date().getMonth() + 2, 1).getMonth() + 1).padStart(2, '0')}-01`,
    horizon: 3,
    p_threshold: 0.1,
    t_threshold: 20,
    method: 4,
    boundary: true,
    boundary_url: UtilsForecast.API_BASE_URL + "/boundary/districts",
    visible: false,
    provinceId: '',
    districtId: '',
}

export interface CommuneLayerConfig {
    layerId: string;
    url: string;
    start_year: number;
    end_year: number;
    month: number; // 1–12
    threshold: number;
    boundary: boolean;
    boundary_url: string;
    visible: boolean;
    provinceId: String,
    districtId: String,
    communeId: String,
}

export const defaultCommuneConfig: CommuneLayerConfig = {
    layerId: LAYER_KEYS.COMMUNE,
    url: UtilsForecast.API_BASE_URL + "/intervention/communes",
    start_year: 2018,
    end_year: 2022,
    month: new Date().getMonth() + 1,
    threshold: 0.5,
    boundary: true,
    boundary_url: UtilsForecast.API_BASE_URL + "/boundary/communes",
    visible: false,
    provinceId: '',
    districtId: '',
    communeId: '',
}
