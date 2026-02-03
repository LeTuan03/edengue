import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector'
import Style from 'ol/style/Style';
import Text from 'ol/style/Text';
import Fill from 'ol/style/Fill';
import Stroke from 'ol/style/Stroke';

import {saveAs} from 'file-saver';
import GeoJSON from 'ol/format/GeoJSON';
import {ForecastInformationV2ApiResourceService} from "@api/my-shop/ForecastInformationV2ApiResourceService";
import {ForecastIndicator, RickMapOutputDto} from "@api/my-shop/index.defs";

const RiskMapUtils = {
    async loadRiskData(map, config, done) {
        function getDateRange(date) {
            const dateobj = new Date(date);
            const startOfMonth = new Date(dateobj.getFullYear(), dateobj.getMonth(), 1);

            const formatDate = (d) => d.toISOString().split("T")[0];
            return {
                start_date: formatDate(startOfMonth),
                end_date: formatDate(dateobj),
            };
        };

        const {start_date, end_date} = getDateRange(config.date);

        const params = {
            fcodes: config.fcodes,
            start_date: start_date,
            end_date: end_date,
            forcast_horizon: 0, //load all horizon
            admin_level: config.admin_level,
            provinceId: config.provinceId,
            districtId: config.districtId,
        };

        map.getLayers().getArray()
            .filter(l => l.get('layer_id') === config.layerId)
            .forEach(l => map.removeLayer(l));

        // 1. Incidence (risk) layers setup
        const riskVectorSource = new VectorSource();
        const riskLayer = new VectorLayer({
            source: riskVectorSource,
            style: (feature) => RiskMapUtils.riskLayerStyleFunction(feature, config),
        });

        riskLayer.set('layer_id', config.layerId);
        riskLayer.set('interaction', true);
        map.addLayer(riskLayer);

        await ForecastInformationV2ApiResourceService.forecastSelect({body: params})
            .then((features: RickMapOutputDto[]) => {
                const riskFeatures = new GeoJSON().readFeatures(
                    {type: 'FeatureCollection', features},
                    {featureProjection: 'EPSG:3857'}
                );
                riskVectorSource.clear();
                riskVectorSource.addFeatures(riskFeatures);
            });

        done(true);
    },

    riskLayerStyleFunction: (feature, config) => {
        const forecast = feature.get('forecast') || {};

        let forecastData = {} as ForecastIndicator;
        if (config.horizon === 0) {
            const data = forecast?.data || [];
            forecastData = data[data.length - 1] || {};
        } else {
            forecastData = forecast?.data?.[config.horizon - 1] || {};
        }

        const {
            high_risk_threshold = 0,
            medium_risk_threshold = 0,
            low_risk_threshold = 0,
            pred_case_mean = 0,
            risk_abs_value = 0,
            risk_zcore_value = 0,
            risk_abs_prob = 0,
            risk_zcore_prob = 0,
        } = forecastData;

        const methodMap = {
            1: pred_case_mean,
            2: risk_abs_value,
            3: risk_zcore_value,
        };

        const probMap = {
            1: 0,
            2: risk_abs_prob,
            3: risk_zcore_prob,
        };

        const risk_value = methodMap[config.method] ?? Math.max(pred_case_mean, risk_abs_value, risk_zcore_value);
        const risk_prob = probMap[config.method] ?? 0;

        let risk = risk_value < low_risk_threshold ? 1 :
            risk_value < medium_risk_threshold ? 2 :
                risk_value < high_risk_threshold ? 3 : 4;

        if ((risk_value < config.t_threshold) && (risk_prob < config.p_threshold))
            risk = 1;

        let prob = 0;
        if (config.map_type === 'map100KPopulation') {
            switch (+config.method) {
                case 1:
                    prob = (forecastData.pred_case_mean || 0) * (100000 / (forecastData.population || 1));
                    break;

                case 2:
                    prob = (forecastData.risk_abs_value || 0) * (100000 / (forecastData.population || 1));
                    break;

                case 3:
                    prob = (forecastData.risk_zcore_value || 0) * (100000 / (forecastData.population || 1));
                    break;
            }

            risk = prob < 21 ? 1 :
                prob < 51 ? 2 :
                    prob < 71 ? 3 : 4;
        }

        const riskColors = {
            1: 'rgba(0, 128, 0, 0.6)',      // Green
            2: 'rgba(255, 255, 0, 0.77)',    // Yellow
            3: 'rgba(255, 174, 0, 0.73)',    // Orange
            4: 'rgba(248, 15, 7, 0.67)',    // Orange
            default: 'rgba(255, 255, 255, 0.9)',
        };

        const color = riskColors[risk] || riskColors.default;
        return new Style({
            fill: new Fill({color}),
            stroke: new Stroke({color: '#333', width: 1}),
            text: new Text({
                text: risk !== undefined ? (config.map_type === 'map100KPopulation' ? prob.toFixed(1) : Math.round(risk_value)) : '',
                font: '12px sans-serif',
                fill: new Fill({color: '#000'}),
                stroke: new Stroke({color: '#fff', width: 2}),
                overflow: false,
            }),
        });
    },

    downloadLayerData(map, layerid, filename = "mapdata.csv") {
        const vectorLayer = map.getLayers().getArray().find(l => l.get(layerid) === 'heatmap');
        const features = vectorLayer?.getSource()?.getFeatures();

        if (!features || features.length === 0) {
            alert("No features to download.");
            return;
        }

        const allKeys = new Set();
        features.forEach(f => {
            const props = f.getProperties();
            for (const k in props) {
                if (k !== 'geometry') allKeys.add(k);
            }
        });

        const headers = Array.from(allKeys);
        const rows = features.map(f => {
            const props = f.getProperties();
            return headers.map(h => JSON.stringify(props[h] ?? "")).join(",");
        });

        const csvContent = `${headers.join(",")}\n${rows.join("\n")}`;
        const blob = new Blob([csvContent], {type: "text/csv;charset=utf-8;"});
        saveAs(blob, filename);
    },

    handleFeatureClick: async (feature, setSelectedFeature, map100KPopulation = false) => {
        if (map100KPopulation) {
            return;
        }

        function getDateRange(dateStr, nYears) {
            const endDate = new Date(dateStr);
            const startDate = new Date(endDate);
            startDate.setFullYear(endDate.getFullYear() - nYears);

            const formatDate = (date) => date.toISOString().split("T")[0];
            return {
                start_date: formatDate(startDate),
                end_date: formatDate(endDate),
            };
        }

        const forecast = feature.get("forecast");
        const featureName = feature.get("address")?.postal;
        const fcode = feature.get("fcode");
        const admin_level = feature.get("administrative_level");
        const {start_date, end_date} = getDateRange(forecast.issue_date, 2);

        const params = {
            fcodes: [fcode],
            start_date,
            end_date,
            forecast_horizon: 0,
            admin_level,
        };

        await ForecastInformationV2ApiResourceService.forecastHistory({body: params}).then((features: any) => {
            setSelectedFeature({
                data: features[fcode],
                name: featureName,
            });
        })
    },

    handleFeatureHover: async (feature: any, setSelectedFeature: any) => {
        const forecast = feature?.get("forecast");
        const featureName = feature?.get("address")['postal'];

        if (forecast?.data) {
            setSelectedFeature({
                data: forecast.data,
                name: featureName
            });
        }
    },

    getFeatureTooltip(feature: any) {
        const name = feature.get('address')['postal'] || 'Unknown';
        const prob = feature.get('forecast').data[0].outbreak_risk_prob * 100;
        return `
      <div style="font-family: sans-serif; padding: 4px 8px;">
        <div style="font-weight: bold; font-size: 14px; margin-bottom: 2px;">${name}</div>
        <div style="font-size: 13px; color: #555;">Outbreak probability: <span style="font-weight: bold; color: #c00;">${prob.toFixed(1)} %</span></div>
      </div>
    `;
    },

    getFeatureMap100KTooltip(feature: any, config: any) {
        const name = feature.get('address')['postal'] || 'Unknown';
        const forecast = feature.get('forecast') || {};
        let forecastData = {} as ForecastIndicator;
        if (config.horizon === 0) {
            const data = forecast?.data || [];
            forecastData = data[data.length - 1] || {};
        } else {
            forecastData = forecast?.data?.[config.horizon - 1] || {};
        }

        let prob = 0;
        switch (+config.method) {
            case 1:
                prob = (forecastData.pred_case_mean || 0) * (100000 / (forecastData.population || 1));
                break;

            case 2:
                prob = (forecastData.risk_abs_value || 0) * (100000 / (forecastData.population || 1));
                break;

            case 3:
                prob = (forecastData.risk_zcore_value || 0) * (100000 / (forecastData.population || 1));
                break;
        }

        return `
      <div style="font-family: sans-serif; padding: 4px 8px;">
        <div style="font-weight: bold; font-size: 14px; margin-bottom: 2px;">${name}</div>
        <div style="font-size: 13px; color: #555;">Number of cases/100k population: <span style="font-weight: bold; color: #c00;">${prob.toFixed(1)}</span></div>
      </div>
    `;
    }
}

export default RiskMapUtils;
