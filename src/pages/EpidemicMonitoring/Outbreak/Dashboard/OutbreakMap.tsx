import React, { useEffect, useRef } from "react";
import "ol/ol.css";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { Cluster, Vector as VectorSource } from "ol/source";
import GeoJSON from "ol/format/GeoJSON";
import { Vector as VectorLayer } from "ol/layer";
import { Fill, Stroke, Style, Text } from "ol/style";
import HeatmapLayer from 'ol/layer/Heatmap';
import { Overlay } from "ol";
import DateUtil from "@ord-core/utils/date.util";
import { useTranslation } from "react-i18next";
import MapUtils from "@ord-core/utils/map.utils";
import { FullScreen } from "ol/control";
import ListDetailCaseModal from "@pages/EpidemicMonitoring/Outbreak/ListDetailCaseModal";
import NumberUtil from "@ord-core/utils/number.util";
import LegendOpenLayer, { LegendItem } from "@ord-components/legend-openlayer/lengend";
import {MaxZoomMap, MinZoomMap} from "@ord-core/AppConst";

export interface OutbreakMapProps {
    defaultCenter: number[];
    zoom: number;
    onPointSelect?: any;
    geoJsonPointData?: any;
    geoJsonPolygonData?: any;
    height?: string;
    typeReport?: 1 | 2 // 2 ổ dịch tổng  hợp: 1 ổ dịch
}

const OutbreakMap: React.FC<OutbreakMapProps> = (props: OutbreakMapProps) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const popupRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<Map | null>(null);
    const viewRef = useRef<View | null>(null);
    const { t } = useTranslation('chart');
    const { t: tEnum } = useTranslation('enum');
    const [isShowModal, setShowModal] = React.useState(false);
    const [outbreakId, setOutbreakId] = React.useState<string>();
    const [legendTitle, setLegendTitle] = React.useState("");
    const [legendData, setLegendData] = React.useState<LegendItem[]>([]);

    const showListPatient = (id: string) => {
        setOutbreakId(id);
        setShowModal(true);
    }

    useEffect(() => {
        if (!mapRef.current) return;
        const baseLayer = new TileLayer({ source: new OSM() });
        const vectorSource = new VectorSource({
            features: new GeoJSON().readFeatures(
                {
                    type: "FeatureCollection",
                    features: props.geoJsonPointData || [],
                }
            ),
        });

        let extraLayer: HeatmapLayer | VectorLayer | null = null;
        if (props.typeReport === 2) {
            extraLayer = new HeatmapLayer({
                source: vectorSource,
                blur: 25,
                radius: 10,
                weight: feature => feature.get('totalCases') || 1
            });
        } else {
            const clusterSource = new Cluster({
                distance: 40,
                source: vectorSource
            });

            extraLayer = new VectorLayer({
                source: clusterSource,
                style: function (feature) {
                    return MapUtils.getColorPointFeatureOutbreak(feature);
                }
            })
        }

        const boundaryLayer = new VectorLayer({
            source: new VectorSource({
                features: new GeoJSON().readFeatures(
                    { type: "FeatureCollection", features: props.geoJsonPolygonData || [] },
                    { featureProjection: "EPSG:3857" }
                ),
            }),
            style: (feature) => new Style({
                fill: props.typeReport === 1 ?
                    new Fill({ color: MapUtils.getColorBoundaryOutbreak(feature.get("totalCases")) })
                    : new Fill({ color: MapUtils.getColorBoundaryOutbreakSummary(feature.get("object")) }),
                stroke: new Stroke({ color: "#7f8c8d", width: 2 }),
                text: new Text({
                    font: '13px Arial',
                    text: props.typeReport === 1 ? feature.get("name") :
                        feature.get("name") + '\n' + ' ( ' + t('outbreakMapDetect') + NumberUtil.formatNumber((feature.get("object")?.detection || 0)) + ')' + '\n' + t('outbreakMapHandle') + NumberUtil.formatNumber(feature.get("object")?.handle || 0),
                    fill: new Fill({ color: '#000' }),
                    stroke: new Stroke({ color: '#fff', width: 2 })
                })
            })
        });

        viewRef.current = new View({
            center: MapUtils.defaultPositionCenter(props.defaultCenter),
            zoom: props.zoom || 15,
            extent: MapUtils.getMdrExtent(),
            minZoom: MinZoomMap,
            maxZoom: MaxZoomMap,
            constrainOnlyCenter: true
        });

        const map = new Map({
            target: mapRef.current,
            layers: [baseLayer, boundaryLayer].filter(Boolean) as any,
            view: viewRef.current,
            controls: [new FullScreen()]
        });

        if (extraLayer) {
            map.addLayer(extraLayer);
        }

        const popupOverlay = new Overlay({
            element: popupRef.current!,
            positioning: "bottom-center",
            stopEvent: false,
            offset: [0, -15],
        });
        map.addOverlay(popupOverlay);

        map.on('pointermove', function (evt) {
            map.getTargetElement().style.cursor = '';
            map.forEachFeatureAtPixel(evt.pixel, function (feature) {
                const featuresInCluster = feature.get('features');
                if (featuresInCluster && featuresInCluster.length >= 1) {
                    map.getTargetElement().style.cursor = 'pointer'; // Indicate expandability
                }
            });
        });

        map.on("click", function (event) {
            if (props.typeReport === 2) {
                let clickedFeatures: any[] = [];
                map.forEachFeatureAtPixel(event.pixel, function (feature) {
                    clickedFeatures.push(feature);
                });

                if (clickedFeatures.length >= 1) {
                    const feature = clickedFeatures[0];
                     // issue 218
                    const extent = feature.getGeometry()?.getExtent()?.slice();
                    if (extent != null) {
                        map.getView().fit(extent, {
                            duration: 1000,    // thời gian zoom (ms)
                            padding: [20, 20, 20, 20], // khoảng cách lề
                            maxZoom: 14,       // giới hạn zoom tối đa
                        });
                    }
                    // issue 218
                    popupOverlay.setPosition(event.coordinate);
                    if (popupRef.current && feature) {
                        popupRef.current.innerHTML = `
                              <b>${feature.get("name")}</b><br>
                              ${t('outbreakMapDetect')} <b> ${feature.get("object")?.detection || ''} </b><br>
                              ${t('outbreakMapHandle')} <b> ${feature.get("object")?.handle || ''}</b><br>             
                               `;
                        popupRef.current.style.display = "block";
                    }
                } else {
                    popupOverlay.setPosition(undefined);
                    if (popupRef.current) popupRef.current.style.display = "none";
                }
            } else {
                const features = map.getFeaturesAtPixel(event.pixel);
                if (features?.length > 0) {
                    // issue 218
                    const extent = features[0].getGeometry()?.getExtent()?.slice();
                    if (extent != null) {
                        map.getView().fit(extent, {
                            duration: 1000,    // thời gian zoom (ms)
                            padding: [20, 20, 20, 20], // khoảng cách lề
                            maxZoom: 14,       // giới hạn zoom tối đa
                        });
                    }
                    // issue 218

                    const cluster = features[0].get("features");
                    if (cluster?.length === 1) {
                        const feature = cluster[0];
                        const coordinates = feature.getGeometry().getCoordinates();
                        popupOverlay.setPosition(coordinates);

                        const outbreakId = feature.get("object")?.id || '';
                        if (popupRef.current) {
                            popupRef.current.innerHTML = `<b>${feature.get("name")}</b><br>
                                  ${t('outbreakMapStatus')} <b>${feature.get("object")?.status !== null ? tEnum('ComboEnum.StatusOutbreakEnum.' + feature.get("object")?.status) : ""}</b><br>             
                                  ${t('outbreakMapStatusVerify')} <b>${feature.get("object")?.statusVerify !== null ? tEnum('ComboEnum.StatusVerifyOutbreakEnum.' + feature.get("object")?.statusVerify) : ""}</b><br>             
                                  ${t('outbreakMapTotalCase')} <b><a href="#" id="showListPatientLink" class="text-primary text-underline"> ${feature.get("object")?.totalCase || ''}</a></b><br>
                                  ${t('outbreakMapInformationDate')} <b> ${DateUtil.showWithFormat(feature.get("object")?.informationDate, 'dd/MM/yyyy')}</b><br>
                                  ${t('outbreakMapVerificationDate')} <b> ${DateUtil.showWithFormat(feature.get("object")?.verificationDate, 'dd/MM/yyyy')}</b><br>
                                  ${t('outbreakMapHandlingStartDate')} <b> ${DateUtil.showWithFormat(feature.get("object")?.handlingStartDate, 'dd/MM/yyyy')}</b><br>
                                  ${t('outbreakMapHandlingEndDate')} <b> ${DateUtil.showWithFormat(feature.get("object")?.handlingEndDate, 'dd/MM/yyyy')}</b><br>`;
                            popupRef.current.style.display = "block";

                            setTimeout(() => {
                                const link = document.getElementById("showListPatientLink");
                                if (link) {
                                    link.addEventListener("click", (event) => {
                                        event.preventDefault();
                                        showListPatient(outbreakId);
                                    }, { once: true });
                                }
                            }, 0);
                        }
                    } else {
                        popupOverlay.setPosition(undefined);
                        if (popupRef.current) popupRef.current.style.display = "none";
                    }
                } else {
                    popupOverlay.setPosition(undefined);
                    if (popupRef.current) popupRef.current.style.display = "none";
                }
            }
        });

        mapInstance.current = map;
        return () => map.setTarget('');
    }
        ,
        [props.geoJsonPointData, props.geoJsonPolygonData]
    )
        ;

    useEffect(() => {
        if (viewRef.current && Array.isArray(props.defaultCenter) && props.defaultCenter.length > 0) {
            viewRef.current.animate({
                center: MapUtils.defaultPositionCenter(props.defaultCenter),
                zoom: props.zoom,
                duration: 500,
            });
        }
    }, [props.defaultCenter, props.zoom]);

    const closeModal = () => {
        setOutbreakId('');
        setShowModal(false);
    }

    useEffect(() => {
        if (props.typeReport === 2) {
            setLegendTitle(t('dashboardChartOutbreakType1'));
            setLegendData([
                { color: "rgb(0,255,0)", label: t('outbreakMapType1NoOutbreak') },
                { color: "rgb(255,0,0)", label: t('outbreakMapType13Outbreak') },
                { color: "rgb(255,165,0)", label: t('outbreakMapType1Other') }
            ])
        } else {
            setLegendTitle(t('dashboardChartOutbreakType2'));
            setLegendData([
                { color: "rgb(255,255,0)", label: t('outbreakMapType2HaveOutbreak') },
                { color: "rgb(0,255,0)", label: t('outbreakMapType1NoOutbreak') }])
        }
    }, [props.typeReport]);

    const isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark';

    return (
        <>
            <div>
                <div ref={mapRef} style={{ width: "100%", height: props?.height || "500px" }} />
                <div
                    ref={popupRef}
                    style={{
                        position: "absolute",
                        // backgroundColor: "white",
                        backgroundColor: isDarkMode ? "#333" : "white",
                        padding: "5px",
                        borderRadius: "4px",
                        display: "none",
                        width: "250px",
                        boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
                    }}
                />
            </div>
            <LegendOpenLayer legendTitle={legendTitle}
                legendWidth={340}
                legendData={legendData} />
            <ListDetailCaseModal isVisible={isShowModal} outbreakId={outbreakId}
                onClose={() => closeModal()}></ListDetailCaseModal>
        </>
    );
};

export default OutbreakMap;

