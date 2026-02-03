import React, {useEffect, useRef, useState, useCallback} from "react";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import {fromLonLat} from "ol/proj";
import "ol/ol.css";
import RiskMapUtils from "./RiskMapUtils";
import useLayerInteraction from "./LayerInteraction";
import styles from "./styles.module.css"
import RiskForecastTable from "./RiskForecastTable";
import {UtilsForecast} from "@pages/EarlyForecastInformation/utilsForecast";
import UiUtils from "@ord-core/utils/ui.utils";
import SyncOutlined from "@ant-design/icons/lib/icons/SyncOutlined";
import DownloadOutlined from "@ant-design/icons/lib/icons/DownloadOutlined";
import {Button} from "antd";
import _ from "lodash";
import MapUtils from "@ord-core/utils/map.utils";
import {MaxZoomMap, MinZoomMap} from "@ord-core/AppConst";
import {useTranslation} from "react-i18next";

const riskMapLegend = [
    {color: "green", label: "low risk"},
    {color: "yellow", label: "medium risk"},
    {color: "orange", label: "high risk"},
    {color: "red", label: "outbreak risk"},
]

const map100KPopulationMapLegend = [
    {color: "green", label: "0–20 cases"},
    {color: "yellow", label: "21–50 cases"},
    {color: "orange", label: "51–70 cases"},
    {color: "red", label: "71+ cases"},
]

const layerLegends = {
    risk: riskMapLegend,
    map100KPopulation: map100KPopulationMapLegend,
};

interface RiskMapWidgetProps {
    provinceId: string;
    districtId: string;
    map100KPopulation: boolean
}

const RiskMapWidget: React.FC<RiskMapWidgetProps> = ({
                                                         provinceId,
                                                         districtId,
                                                         map100KPopulation = false,
                                                     }) => {

    const {t} = useTranslation(["forecast-information"]);
    const mapRef = useRef<HTMLDivElement | null>(null);
    const olMapRef = useRef<Map | null>(null);

    const [loading, setLoading] = useState(false);
    const [selectedFeature, setSelectedFeature] = useState<any>(null);

    const [layerConfig, setLayerConfig] = useState({
        layerId: 'risk',
        fcodes: null,
        date: `${new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1).getFullYear()}-${String(new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1).getMonth() + 1).padStart(2, '0')}-01`,
        horizon: 3,
        t_threshold: 20,
        p_threshold: 0.1,
        map_type: map100KPopulation ? 'map100KPopulation' : 'risk',
        method: 1,
        forecast_url: UtilsForecast.API_BASE_URL + "/forecast/select",
        visible: true,
        provinceId: provinceId,
        districtId: districtId
    });

    const [draftConfig, setDraftConfig] = useState(layerConfig);
    const applyLayerConfig = useCallback(() => {
        const layerLoader = RiskMapUtils.loadRiskData;
        setLayerConfig(draftConfig);

        if (olMapRef.current && typeof layerLoader === "function") {
            UiUtils.setBusy();
            setLoading(true);

            const timeoutId = setTimeout(() => {
                setLoading(false);
                UiUtils.clearBusy();
            }, 120000);

            layerLoader(olMapRef.current, draftConfig, (success = true) => {
                clearTimeout(timeoutId);
                UiUtils.clearBusy();
                setLoading(!success);
            });
        }
    }, [layerConfig, draftConfig]);

    useEffect(() => {
        const mapContainer = mapRef.current;
        if (!mapContainer) return;

        const map = new Map({
            target: mapContainer,
            layers: [new TileLayer({source: new OSM()})],
            view: new View({
                center: fromLonLat([106.0, 10.0]),
                zoom: 7,
                extent: MapUtils.getMdrExtent(),
                minZoom: MinZoomMap,
                maxZoom: MaxZoomMap,
                constrainOnlyCenter: true,
                projection: "EPSG:3857",
            }),
        });

        olMapRef.current = map;
        const resizeObserver = new ResizeObserver(() => {
            map.updateSize();
        });

        resizeObserver.observe(mapContainer);
        return () => {
            resizeObserver.disconnect();
            if (olMapRef.current) {
                olMapRef.current.setTarget(undefined);
            }
        };
    }, []);

    useEffect(() => {
        if (layerConfig.visible) {
            applyLayerConfig();
        }
    }, []);

    useEffect(() => {
        const draftConfigPrev = _.clone(draftConfig);
        draftConfigPrev.provinceId = provinceId;
        draftConfigPrev.districtId = districtId;

        setDraftConfig(draftConfigPrev);

        const layerConfigPrev = _.clone(layerConfig);
        layerConfigPrev.provinceId = provinceId;
        layerConfigPrev.districtId = districtId;
        setLayerConfig(layerConfigPrev);

        if (layerConfig.visible) {
            applyLayerConfig();
        }
    }, [provinceId , districtId]);

    const handleConfigChange = (e: any) => {
        const {name, type, value, checked} = e.target;
        const newValue = type === 'checkbox' ? checked : value;

        const updatedConfig = {
            ...draftConfig,
            [name]: newValue,
        };

        setDraftConfig(updatedConfig);
        if (olMapRef.current && ["p_threshold", "t_threshold", "method", "horizon"].includes(name)) {
            const layer = olMapRef.current.getLayers().getArray().find(
                l => l.get('layer_id') === draftConfig.layerId
            );
            if (layer) {
                layer.setStyle((feature: any) => RiskMapUtils.riskLayerStyleFunction(feature, updatedConfig));
                layer.getSource().changed();
            }
        }
    };

    useLayerInteraction({
        map: olMapRef.current,
        layerid: 'risk',
        onClick: (feature: any) => RiskMapUtils.handleFeatureClick(feature, setSelectedFeature, map100KPopulation),
        onHover: RiskMapUtils.handleFeatureHover,
        getTooltipContent: (feature: any) => map100KPopulation ? RiskMapUtils.getFeatureMap100KTooltip(feature, draftConfig)
            : RiskMapUtils.getFeatureTooltip(feature),
        active: true,
    });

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
                        {[
                            {label:  t("issueDate"), name: "date", type: "date", width: "160px"},
                            {
                                label: t('probThreshold'),
                                name: "p_threshold",
                                min: 0,
                                max: 1,
                                step: 0.1,
                                type: "number",
                                width: "120px"
                            },
                            {
                                label:  t("tolerance"),
                                name: "t_threshold",
                                min: 0,
                                step: 1,
                                type: "number",
                                width: "80px"
                            },
                        ].map(({label, name, min, max, step, type, width}) => (
                            <div key={name} style={{display: "flex", flexDirection: "column", width}}>
                                <label>{label}:</label>
                                <input
                                    type={type}
                                    name={name}
                                    value={draftConfig[name] || ""}
                                    min={min}
                                    max={max}
                                    step={step}
                                    onChange={handleConfigChange}
                                    disabled={loading}
                                    style={{width}}
                                />
                            </div>
                        ))}

                        <div style={{display: "flex", flexDirection: "column"}}>
                            <label>{t("forecastHorizon")}:</label>
                            <select
                                name="horizon"
                                value={draftConfig.horizon}
                                onChange={handleConfigChange}
                                disabled={loading}
                            >
                                <option value="1">1 month</option>
                                <option value="2">2 months</option>
                                <option value="3">3 months</option>
                            </select>
                        </div>

                        <div style={{display: "flex", flexDirection: "column"}}>
                            <label>{t("method")}:</label>
                            <select
                                name="method"
                                value={draftConfig.method}
                                onChange={handleConfigChange}
                                disabled={loading}
                            >
                                <option value="1">Prediction mean</option>
                                <option value="2">Absolute score</option>
                                <option value="3">Z-Score</option>
                                {!map100KPopulation &&
                                    <option value="4">Combined</option>
                                }
                            </select>
                        </div>

                        <Button
                            type="primary"
                            onClick={applyLayerConfig}
                            disabled={loading}
                            className="p-2 rounded-full hover:bg-gray-200 transition"
                            title={t("refreshData")}
                        >
                            <SyncOutlined style={{fontSize: 16}}/>
                        </Button>
                        <Button
                            type="default"
                            onClick={() => RiskMapUtils.downloadLayerData(olMapRef.current, draftConfig.layerId, "danh_gia_nguy_co.csv")}
                            className="p-2 rounded-full hover:bg-gray-200 transition"
                            title={t("downloadCSV")}
                            disabled={loading}
                        >
                            <DownloadOutlined style={{fontSize: 16}}/>
                        </Button>
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        flexDirection: "row",
                        width: "100%",
                        height: "500px",
                    }}
                >
                    <div
                        ref={mapRef}
                        style={{
                            flex: 1,
                            position: "relative",
                            backgroundColor: "#ddd",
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
                                {t("loadingData")}
                            </div>
                        )}
                    </div>
                    {selectedFeature && (
                        <div
                            style={{
                                flex: "0 0 50%",
                                overflowY: "auto",
                                padding: "10px",
                                backgroundColor: "#fff",
                                borderLeft: "1px solid #ccc",
                            }}
                        >
                            <RiskForecastTable featureName={selectedFeature.name} forecastData={selectedFeature.data}/>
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

        </>
    );
};

export default RiskMapWidget;
