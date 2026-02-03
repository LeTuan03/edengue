import React, {useEffect, useRef, useState, useCallback} from "react";
import {Map, View} from "ol";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import {fromLonLat} from "ol/proj";
import CommuneLayerConfigTab from "./CommuneLayerConfigTab";
import DistrictLayerConfigTab from "./DistrictLayerConfigTab";
import useLayerInteraction from "./LayerInteractionTooltip";
import LayerManager from "./LayerManager";
import InterventionMapUtils from "./InterventionMapUtils";
import {defaultDistrictConfig, defaultCommuneConfig, LAYER_KEYS} from "./LayerConfig";
import styles from "./styles.module.css";
import UiUtils from "@ord-core/utils/ui.utils";
import {Button} from "antd";
import SyncOutlined from "@ant-design/icons/lib/icons/SyncOutlined";
import DownloadOutlined from "@ant-design/icons/lib/icons/DownloadOutlined";
import _ from "lodash";
import {MaxZoomMap, MinZoomMap} from "@ord-core/AppConst";
import MapUtils from "@ord-core/utils/map.utils";
import {useTranslation} from "react-i18next";

const districtMapLegend = [
    {color: "green", label: "0–20 predicted cases"},
    {color: "yellow", label: "21–50 predicted cases"},
    {color: "orange", label: "51–70 predicted cases"},
    {color: "red", label: "71+ predicted cases"},
]

const communeMapLegend = [
    {color: "green", label: "0–20 cases"},
    {color: "yellow", label: "21–50 cases"},
    {color: "orange", label: "51–70 cases"},
    {color: "red", label: "71+ cases"},
]

const layerLegends = {
    // [LAYER_KEYS.DISTRICT]: districtMapLegend,
    [LAYER_KEYS.COMMUNE]: communeMapLegend
};

const layerLoaders = {
    // [LAYER_KEYS.DISTRICT]: InterventionMapUtils.loadDistrictLayer,
    [LAYER_KEYS.COMMUNE]: InterventionMapUtils.loadCommuneLayer,
};

const layerStyles = {
    // [LAYER_KEYS.DISTRICT]: InterventionMapUtils.districtStyleFunction,
    [LAYER_KEYS.COMMUNE]: InterventionMapUtils.communeStyleFunction,
};

interface InterventionMapWidgetProps {
    provinceId: string;
    // districtId: string;
    communeId: string;
}

const InterventionMapWidget: React.FC<InterventionMapWidgetProps> = ({provinceId, communeId}) => {
    const mapRef = useRef<HTMLDivElement | null>(null);
    const olMapRef = useRef<Map | null>(null);
    const {t} = useTranslation(["forecast-information"]);
    const [loading, setLoading] = useState(false);
    // const [activeTab, setActiveTab] = useState(LAYER_KEYS.DISTRICT);
    const [activeTab, setActiveTab] = useState(LAYER_KEYS.COMMUNE);
    const layerConfigComponents = {
        // [LAYER_KEYS.DISTRICT]: DistrictLayerConfigTab,
        [LAYER_KEYS.COMMUNE]: CommuneLayerConfigTab,
    };

    const defaultConfigs = {
        // [LAYER_KEYS.DISTRICT]: defaultDistrictConfig,
        [LAYER_KEYS.COMMUNE]: defaultCommuneConfig,
    };

    const [layerConfigs, setLayerConfigs] = useState(defaultConfigs);
    const {getLayer} = LayerManager;

    const applyLayerConfig = useCallback((key: any) => {
        if (olMapRef.current && typeof layerLoaders[key] === "function") {
            UiUtils.setBusy();
            setLoading(true);
            const timeoutId = setTimeout(() => {
                UiUtils.clearBusy();
                setLoading(false);
            }, 120000);

            layerLoaders[key](olMapRef.current, layerConfigs[key], (success = true) => {
                clearTimeout(timeoutId);
                UiUtils.clearBusy();
                setLoading(false);
            });
        }
    }, [layerConfigs]);

    useEffect(() => {
        const mapContainer = mapRef.current;
        if (!mapContainer) return;

        const map = new Map({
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

    const didMountRef = useRef(false);
    useEffect(() => {
        if (didMountRef.current) {
            Object.keys(layerConfigs).forEach((key) => {
                if (layerConfigs[key].visible) {
                    applyLayerConfig(key);
                }
            });
        } else {
            didMountRef.current = true;
        }
    }, [layerConfigs, applyLayerConfig]);

    useEffect(() => {
        const boundaryLayerKey = `${activeTab}_boundary`;
        const layer = getLayer(boundaryLayerKey);
        const hasBoundaryConfig = layerConfigs[activeTab]?.boundary;

        if (hasBoundaryConfig) {
            if (layer) {
                layer.setVisible(true);
            } else {
                applyLayerConfig(activeTab);
            }
        } else {
            if (layer) {
                layer.setVisible(false);
            }
        }
    }, [activeTab, getLayer, layerConfigs, applyLayerConfig]);

    useEffect(() => {
        Object.keys(layerConfigs).forEach((layerId) => {
            const layer = getLayer(layerId);
            if (!layer) return;

            if (layerId === activeTab) {
                layer.setStyle(layerStyles[layerId]);
            } else {
                layer.setStyle(InterventionMapUtils.boundaryLayerStyleFunction);
            }
        });
    }, [activeTab, layerConfigs, getLayer]);

    useEffect(() => {
        const updatedConfigs = _.cloneDeep(layerConfigs);

        Object.keys(updatedConfigs).forEach(key => {
            updatedConfigs[key].provinceId = provinceId || '';
            // updatedConfigs[key].districtId = districtId || '';
        });

        setLayerConfigs(updatedConfigs);
        // console.error(districtId, provinceId);
    }, [provinceId]);

    const updateLayerConfig = (key: any, updater: any) => {
        setLayerConfigs((prev) => ({
            ...prev,
            [key]: typeof updater === "function" ? updater(prev[key]) : updater,
        }));
    };

    const ActiveLayerComponent = layerConfigComponents[activeTab];
    // useLayerInteraction({
    //     map: olMapRef.current,
    //     layerId: LAYER_KEYS.DISTRICT,
    //     getLayer: () => getLayer(LAYER_KEYS.DISTRICT),
    //     onHover: InterventionMapUtils.handleDistrictHover,
    //     onClick: InterventionMapUtils.handleDistrictClick,
    //     getTooltipContent: InterventionMapUtils.getDistrictTooltip,
    //     active: activeTab === LAYER_KEYS.DISTRICT,
    // });

    useLayerInteraction({
        map: olMapRef.current,
        layerId: LAYER_KEYS.COMMUNE,
        getLayer: () => getLayer(LAYER_KEYS.COMMUNE),
        onHover: InterventionMapUtils.handleCommuneHover,
        onClick: InterventionMapUtils.handleCommuneClick,
        getTooltipContent: InterventionMapUtils.getCommuneTooltip,
        active: activeTab === LAYER_KEYS.COMMUNE,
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
                    }}
                >
                    <div style={{borderBottom: "1px solid #ccc", display: "flex"}}>
                        {Object.keys(layerConfigs).map((key) => (
                            <Button
                                key={key}
                                onClick={() => setActiveTab(key)}
                                style={{
                                    padding: "8px 16px",
                                    backgroundColor: activeTab === key ? "#fff" : "#e0e0e0",
                                    border: "1px solid #ccc",
                                    borderBottom: activeTab === key ? "none" : "1px solid #ccc",
                                    borderTopLeftRadius: "8px",
                                    borderTopRightRadius: "8px",
                                    borderBottomLeftRadius: "0",
                                    borderBottomRightRadius: "0",
                                    fontWeight: activeTab === key ? "bold" : "normal",
                                    marginRight: "-1px",
                                    marginBottom: "-1px",
                                    zIndex: activeTab === key ? 2 : 1,
                                    position: "relative",
                                    cursor: "pointer",
                                }}
                            >
                                {key.charAt(0).toUpperCase() + key.slice(1)}
                            </Button>
                        ))}
                    </div>
                    <div style={{
                        border: "1px solid #ccc",
                        borderTop: "none",
                        borderRadius: "0 0 8px 8px",
                        backgroundColor: "#fff",
                        padding: "10px",
                        display: "flex",
                        alignItems: "center",
                        gap: "20px",
                        flexWrap: "wrap"
                    }}>
                        <ActiveLayerComponent
                            config={layerConfigs[activeTab]}
                            setConfig={(newCfg) => updateLayerConfig(activeTab, newCfg)}
                            loading={loading}
                        />
                        <div style={{marginTop: "0px", display: "flex", gap: "10px"}}>
                            <Button type="primary"
                                    onClick={() => applyLayerConfig(activeTab)}
                                    disabled={loading}
                                    className="p-2 rounded-full hover:bg-gray-200 transition"
                                    title={t("refreshData")}
                            >
                                <SyncOutlined style={{fontSize: 16}}/>
                            </Button>
                            <Button
                                onClick={() => MapUtils.downloadLayerData(olMapRef.current, layerConfigs[activeTab].layerId, `intervention_${activeTab}.csv`)}
                                className="p-2 rounded-full hover:bg-gray-200 transition"
                                title={t("downloadCSV")}
                                disabled={loading}
                            >
                                <DownloadOutlined style={{fontSize: 16}}/>
                            </Button>
                        </div>
                    </div>
                </div>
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
                </div>
            </div>

            <div className={styles["map-legend"]}>
                {layerLegends[activeTab]?.map(({color, label}, idx) => (
                    <div key={idx}>
                        <span className={styles["legend-color"]} style={{backgroundColor: color}}></span> {label}
                    </div>
                ))}
            </div>
        </>
    );
};

export default InterventionMapWidget;
