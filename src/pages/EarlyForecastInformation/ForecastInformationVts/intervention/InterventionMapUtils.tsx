import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import {Style, Fill, Stroke} from 'ol/style';
import {saveAs} from 'file-saver';
import GeoJSON from 'ol/format/GeoJSON';
import LayerManager from "./LayerManager";
import {CommuneLayerConfig, DistrictLayerConfig, LAYER_KEYS} from "./LayerConfig";
import Map from 'ol/Map';
import Utils from "@ord-core/utils/utils";
import UiUtils from "@ord-core/utils/ui.utils";
import {ForecastInformationV2ApiResourceService} from "@api/my-shop/ForecastInformationV2ApiResourceService";
import {
    ForecastAddressFeature,
    InformationInputPagedDto,
    InterventionCommuneOutputDto,
    InterventionOutputDto
} from "@api/my-shop/index.defs";

const {addLayer, removeLayer, getLayer} = LayerManager;
const InterventionMapUtils = {
    async loadBoundaryLayer(map: Map, layerId = 'boundary', url: string, provinceId: string, districtId: string) {
        const parmas: InformationInputPagedDto = {};
        parmas.provinceId = provinceId;
        parmas.districtId = districtId;

        await ForecastInformationV2ApiResourceService.districts({body: parmas}).then((features: ForecastAddressFeature[]) => {
            const existingLayer = getLayer(layerId);
            if (existingLayer) {
                removeLayer(layerId, map);
            }
            const vectorLayer = new VectorLayer({
                source: new VectorSource({
                    features: new GeoJSON().readFeatures(
                        {type: 'FeatureCollection', features},
                        {featureProjection: 'EPSG:3857'}
                    ),
                }),
                style: InterventionMapUtils.boundaryLayerStyleFunction,
            });

            vectorLayer.set(layerId, true);
            addLayer(layerId, vectorLayer, map);
        })
    },

    async loadDistrictLayer(map: Map, config: DistrictLayerConfig, done: (success: boolean) => void) {
        const layerParamBuilders = {
            "district": ({
                             date,
                             horizon,
                             p_threshold,
                             t_threshold,
                             method,
                             provinceId,
                             districtId
                         }: DistrictLayerConfig) => ({
                intervention_date: date,
                forecast_horizon: horizon,
                p_threshold,
                t_threshold,
                method,
                provinceId,
                districtId
            }),
        };

        const url = config.url;
        const layerId = config.layerId;
        const params = layerParamBuilders[layerId]?.(config);

        if (config.boundary === true) {
            await InterventionMapUtils.loadBoundaryLayer(map, "district_boundary", config.boundary_url || '', config.provinceId, config.districtId);
        } else {
            removeLayer("district_boundary", map);
        }

        await ForecastInformationV2ApiResourceService.interventionDistricts({body: params})
            .then((features: InterventionOutputDto[]) => {
                const existingLayer = getLayer(layerId);
                if (existingLayer) {
                    removeLayer(layerId, map);
                }

                const vectorLayer = new VectorLayer({
                    source: new VectorSource({
                        features: new GeoJSON().readFeatures(
                            {type: 'FeatureCollection', features},
                            {featureProjection: 'EPSG:3857'}
                        ),
                    }),
                    style: InterventionMapUtils.districtStyleFunction,
                });

                vectorLayer.set(layerId, true);
                addLayer(layerId, vectorLayer, map);
            })

        done(true);
    },

    async loadCommuneLayer(map: Map, config: CommuneLayerConfig, done: (success: boolean) => void) {
        const layerParamBuilders = {
            "commune": ({start_year, end_year, month, threshold, provinceId, districtId}) => ({
                start_year, end_year, month, threshold, provinceId, districtId
            }),
        };

        const url = config.url;
        const layerId = config.layerId;
        const params = layerParamBuilders[layerId]?.(config);

        if (config.boundary === true) {
            await InterventionMapUtils.loadBoundaryLayer(map, "commune_boundary", config.boundary_url);
        } else {
            removeLayer("commune_boundary", map); // Remove from olLayersRef too
        }

        const districtLayer = getLayer(LAYER_KEYS.DISTRICT); // Get district layer
        if (districtLayer && districtLayer.getSource) {
            const features = districtLayer.getSource().getFeatures();
            params['fcodes'] = features
                .map((feature: any) => feature.get('fcode'))
                .filter((fcode: string) => Utils.isNotNull(fcode));
        } else {
            UiUtils.showError('District layer not found or has no features');
            console.warn('District layer not found or has no features');
        }

        await ForecastInformationV2ApiResourceService.interventionCommunes({body: params})
            .then((features: InterventionCommuneOutputDto[]) => {
                const existingLayer = getLayer(layerId);
                if (existingLayer) {
                    removeLayer(layerId, map); // Remove from olLayersRef too
                }

                const vectorLayer = new VectorLayer({
                    source: new VectorSource({
                        features: new GeoJSON().readFeatures(
                            {type: 'FeatureCollection', features},
                            {featureProjection: 'EPSG:3857'}
                        ),
                    }),
                    style: InterventionMapUtils.communeStyleFunction,
                });

                vectorLayer.set(layerId, true);
                addLayer(layerId, vectorLayer, map);
            })
        done(true);
    },

    boundaryLayerStyleFunction(feature: any) {
        feature.get("fcode");
        return new Style({
            fill: new Fill({color: 'rgba(255, 255, 255, 0.3)'}),
            stroke: new Stroke({color: '#333', width: 0.1}),
        });
    },

    districtStyleFunction(feature: any) {
        const rawValue = feature.get('pred_case_mean');
        const cases = typeof rawValue === 'number' ? Math.round(rawValue) : 0;

        return new Style({
            fill: new Fill({color: InterventionMapUtils.getColorByCases(cases)}),
            stroke: new Stroke({color: '#333', width: 1}),
        });
    },

    communeStyleFunction(feature: any) {
        const cases = feature.get('cases') || 0;
        return new Style({
            fill: new Fill({color: InterventionMapUtils.getColorByCases(cases)}),
            stroke: new Stroke({color: '#333', width: 1}),
        });
    },

    getColorByCases(cases: number) {
        if (cases <= 20) return 'rgba(0, 128, 0, 0.5)';
        if (cases <= 50) return 'rgba(255, 255, 0, 0.5)';
        if (cases <= 70) return 'rgba(255, 165, 0, 0.5)';
        return 'rgba(255, 0, 0, 0.6)';
    },

    downloadLayerData(map, layerid, filename = "mapdata.csv") {
        const vectorLayer = map.getLayers().getArray().find(layer => layer.get(layerid));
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
        const rows = features.map((f: any) => {
            const props = f.getProperties();
            return headers.map(h => JSON.stringify(props[h] ?? "")).join(",");
        });

        const csvContent = `${headers.join(",")}\n${rows.join("\n")}`;
        const blob = new Blob([csvContent], {type: "text/csv;charset=utf-8;"});
        saveAs(blob, filename);
    },

    handleDistrictHover(feature: any) {
        if (feature) {
        }
    },

    handleDistrictClick(feature: any, map: Map) {
        if (!map || !feature) return;
        const geometry = feature.getGeometry();
        if (geometry) {
            const extent = geometry.getExtent();
            map.getView().fit(extent, {
                padding: [50, 50, 50, 50],
                duration: 500,
                maxZoom: 16,
            });
        }
    },

    handleCommuneHover(feature: any) {
        if (feature) {
            return;
        }
    },

    handleCommuneClick(feature: any, map: Map) {
        if (!map || !feature) return;
        const geometry = feature.getGeometry();
        if (geometry) {
            const extent = geometry.getExtent();
            map.getView().fit(extent, {
                padding: [50, 50, 50, 50],
                duration: 500,
                maxZoom: 16,
            });
        }
    },

    getDistrictTooltip(feature: any) {
        const name = feature.get('address') || 'Unknown';
        const rawValue = feature.get('pred_case_mean');
        const cases = typeof rawValue === 'number' ? Math.round(rawValue) : 'N/A';

        return `
      <div style="font-family: sans-serif; padding: 4px 8px;">
        <div style="font-weight: bold; font-size: 14px; margin-bottom: 2px;">${name}</div>
        <div style="font-size: 13px; color: #555;">Total: <span style="font-weight: bold; color: #c00;">${cases} cases predicted</span></div>
      </div>
    `;
    },

    getCommuneTooltip(feature: any) {
        const name = feature.get('name') || 'Unknown';
        const cases = feature.get('cases') ?? 'N/A';
        return `
      <div style="font-family: sans-serif; padding: 4px 8px;">
        <div style="font-weight: bold; font-size: 14px; margin-bottom: 2px;">${name}</div>
        <div style="font-size: 13px; color: #555;">Total: <span style="font-weight: bold; color: #c00;">${cases} cases</span></div>
      </div>
    `;
    },

};

export default InterventionMapUtils;
