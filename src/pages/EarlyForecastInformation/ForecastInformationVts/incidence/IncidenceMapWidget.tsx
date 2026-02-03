import React, {useEffect, useRef, useState, useCallback} from "react";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import {fromLonLat} from "ol/proj";
import "ol/ol.css";
import IncidenceMapUtils from "./IncidenceMapUtils";
import useLayerInteraction from "./LayerInteraction";
import styles from "./styles.module.css"
import IncidenceAnalyzer from "./IncidenceAnalyzer"
import IncidenceClusterAnalyzer from "./IncidenceClusterAnalyzer"
import AnimatedHeatmap from "./IncidenceAnimatedHeatmapPlain";
import {UtilsForecast} from "@pages/EarlyForecastInformation/utilsForecast";
import UiUtils from "@ord-core/utils/ui.utils";
import SyncOutlined from "@ant-design/icons/lib/icons/SyncOutlined";
import DownloadOutlined from "@ant-design/icons/lib/icons/DownloadOutlined";
import Button from "antd/es/button";
import _ from "lodash";
import {MaxZoomMap, MinZoomMap} from "@ord-core/AppConst";
import MapUtils from "@ord-core/utils/map.utils";
import {useTranslation} from "react-i18next";

const clusterMapLegend = [
    {color: '#339966', label: "0–20 cases"},
    {color: '#cc9900', label: "21–50 cases"},
    {color: '#ff6600', label: "51–70 cases"},
    {color: '#cc0000', label: "71+ cases"},
]

const incidenceMapLegend = [
    {color: '#339966', label: "0–20 cases"},
    {color: '#cc9900', label: "21–50 cases"},
    {color: '#ff6600', label: "51–70 cases"},
    {color: '#cc0000', label: "71+ cases"},
]

const heatMapLegend = [
    {color: "green", label: "low density"},
    {color: "yellow", label: "medium density"},
    {color: "red", label: "high density"},
]

const layerLegends = {
    cluster: clusterMapLegend,
    heatmap: heatMapLegend,
    incidence: incidenceMapLegend,
};

interface IncidenceMapWidgetProps {
    provinceId: string;
    communeId: string;
}

const IncidenceMapWidget: React.FC<IncidenceMapWidgetProps> = ({provinceId, communeId}) => {
    const mapRef = useRef<HTMLDivElement | null>(null);
    const olMapRef = useRef<Map | null>(null);

    const [loading, setLoading] = useState(false);
    const [selectedCluster, setSelectedCluster] = useState(null);
    const [selectedFeature, setSelectedFeature] = useState(null);
    const {t} = useTranslation(["forecast-information"]);

    const [layerConfig, setLayerConfig] = useState({
        layerid: 'incidence',
        case_url: UtilsForecast.API_BASE_URL + "/cases/select",
        fcodes: null,
        start_date: "2022-01-01",
        end_date: "2022-02-01",
        window_size: 14,
        map_type: "cluster",
        boundary: true,
        boundary_url: UtilsForecast.API_BASE_URL + "/boundary/districts",
        incidence_url: UtilsForecast.API_BASE_URL + "/cases/incidence",
        visible: false,
        province_Id: provinceId,
        commune_Id: communeId
        // district_Id: districtId
    });

    const [draftConfig, setDraftConfig] = useState(layerConfig);

    const applyLayerConfig = useCallback(() => {
        const layerLoader = IncidenceMapUtils.loadIncidenceData;
        setLayerConfig(draftConfig);
        if (olMapRef.current && typeof layerLoader === "function") {
            UiUtils.setBusy();
            const timeoutId = setTimeout(() => {
                UiUtils.clearBusy();
            }, 360000);

            layerLoader(olMapRef.current, draftConfig, (success = true) => {
                clearTimeout(timeoutId);
                UiUtils.clearBusy();
            });
        }
    }, [layerConfig, draftConfig]);

    useEffect(() => {
        const mapContainer = mapRef.current;
        if (!mapContainer) return;

        olMapRef.current = new Map({
            target: mapContainer,
            layers: [new TileLayer({source: new OSM()})],
            view: new View({
                center: fromLonLat([106.0, 10.0]),
                zoom: 7,
                projection: "EPSG:3857",
                minZoom: MinZoomMap,
                maxZoom: MaxZoomMap,
                extent: MapUtils.getMdrExtent(),
                constrainOnlyCenter: true,
            }),
        });

        const resizeObserver = new ResizeObserver(() => {
            if (olMapRef.current) olMapRef.current.updateSize();
        });

        if (mapContainer) resizeObserver.observe(mapContainer);

        return () => {
            if (mapContainer) resizeObserver.unobserve(mapContainer);
            if (olMapRef.current) olMapRef.current.setTarget(undefined);
        };
    }, []);

    const didMountRef = useRef(false);
    useEffect(() => {
        if (didMountRef.current) {
            if (layerConfig.visible) {
                applyLayerConfig();
            }
        } else {
            didMountRef.current = true;
        }
    }, [layerConfig, applyLayerConfig]);

    useEffect(() => {
        const draftConfigPrev = _.clone(draftConfig);
        draftConfigPrev.province_Id = provinceId;
        // draftConfigPrev.district_Id = districtId;
        draftConfigPrev.commune_Id = communeId;

        setDraftConfig(draftConfigPrev);

        const layerConfigPrev = _.clone(layerConfig);
        layerConfigPrev.province_Id = provinceId;
        // layerConfigPrev.district_Id = districtId;
        layerConfigPrev.commune_Id = communeId;
        setLayerConfig(layerConfigPrev);

        applyLayerConfig();
    }, [provinceId || '', communeId || '']);


    const handleConfigChange = (e: any) => {
        const {name, type, value, checked} = e.target;
        const newValue = type === 'checkbox' ? checked : value;

        const updatedConfig = {
            ...draftConfig,
            [name]: newValue,
        };

        setDraftConfig(updatedConfig);

        if (olMapRef.current && (name === 'map_type') || (name == 'boundary')) {
            IncidenceMapUtils.setLayersVisibility(updatedConfig, olMapRef.current);
        }
    };

    useLayerInteraction({
        map: olMapRef.current,
        layerid: 'incidence', //enable interaction with cluster
        onClick: (feature, map) => IncidenceMapUtils.handleIncidenceClick(feature, map, setSelectedFeature),
        active: true,
    });

    useLayerInteraction({
        map: olMapRef.current,
        layerid: 'cluster', //enable interaction with cluster
        onClick: (feature, map) => IncidenceMapUtils.handleClusterClick(feature, map, setSelectedCluster),
        active: true,
    });

    // @ts-ignore
    return (
        <>
            <div className="widget-content" style={{width: "100%", height: "100%", boxSizing: "border-box", padding: "16px"}}>
                <div
                    style={{
                        marginBottom: "10px",
                        background: "#f5f5f5",
                        padding: "10px",
                        borderRadius: "5px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <div style={{display: "flex", flexWrap: "wrap", gap: "20px"}}>
                        <div style={{display: "flex", flexDirection: "column"}}>
                            <label>{t('startDate')}:</label>
                            <input
                                type="date"
                                name="start_date"
                                value={draftConfig.start_date}
                                onChange={handleConfigChange}
                                disabled={loading}
                            />
                        </div>
                        <div style={{display: "flex", flexDirection: "column"}}>
                            <label>{t('endDate')}:</label>
                            <input
                                type="date"
                                name="end_date"
                                value={draftConfig.end_date}
                                onChange={handleConfigChange}
                                disabled={loading}
                            />
                        </div>
                        <div style={{display: "flex", flexDirection: "column"}}>
                            <label>{t('mapType')}:</label>
                            <select
                                name="map_type"
                                value={draftConfig.map_type}
                                onChange={handleConfigChange}
                                disabled={loading}
                            >
                                <option value="cluster">Cluster</option>
                                <option value="heatmap">Heatmap</option>
                                <option value="incidence">Incidence</option>
                            </select>
                        </div>

                        <div style={{display: "flex", flexDirection: "column"}}>
                            <label>{t('boundary')}:</label>
                            <input
                                type="checkbox"
                                name="boundary"
                                checked={draftConfig.boundary}
                                onChange={handleConfigChange}
                                disabled={loading}
                            />
                        </div>
                        <Button type="primary"
                                onClick={applyLayerConfig}
                                disabled={loading}
                                className="p-2 rounded-full hover:bg-gray-200 transition"
                                title={t('refreshData')}
                        >
                            <SyncOutlined style={{fontSize: 16}}/>
                        </Button>
                        <Button
                            onClick={() => IncidenceMapUtils.downloadLayerData(olMapRef.current, layerConfig.layerid, "danh_sach_ca_benh.csv")}
                            className="p-2 rounded-full hover:bg-gray-200 transition"
                            title={t('downloadCSV')}
                            disabled={loading}
                        >
                            <DownloadOutlined style={{fontSize: 16}}/>
                        </Button>
                    </div>
                </div>

                {draftConfig.map_type === 'heatmap' && (
                    <AnimatedHeatmap
                        heatmapLayer={olMapRef.current
                            ?.getLayers()
                            .getArray()
                            .find(l => l.get(draftConfig.layerid) === 'heatmap')}
                        config={draftConfig}
                        isVisible
                    />
                )}

                <div
                    ref={mapRef}
                    style={{
                        position: "relative",
                        width: "100%",
                        height: "500px",
                        backgroundColor: "#ddd",
                        boxSizing: "border-box",
                    }}
                >
                    {loading && (
                        <div
                            style={{
                                position: "absolute",
                                top: 0, left: 0, right: 0, bottom: 0,
                                background: "rgba(255,255,255,0.7)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                zIndex: 1000,
                                fontWeight: "bold",
                            }}
                        >
                            {t('loadingData')}
                        </div>
                    )}
                </div>
            </div>
            <div className={styles["map-legend"]}>
                {layerLegends[draftConfig.map_type]?.map(({color, label}, idx) => (
                    <div key={idx}>
                        <span className={styles["legend-color"]} style={{backgroundColor: color}}></span> {label}
                    </div>
                ))}
            </div>

            {selectedCluster && (
                <IncidenceClusterAnalyzer
                    clusterFeature={selectedCluster.feature}
                    map={selectedCluster.map}
                />
            )}

            {selectedFeature && (
                <IncidenceAnalyzer
                    feature={selectedFeature.feature}
                    map={selectedFeature.map}
                />
            )}

        </>
    );
};

export default IncidenceMapWidget;
