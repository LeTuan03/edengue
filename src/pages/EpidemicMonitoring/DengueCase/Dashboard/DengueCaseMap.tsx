import React, {useEffect, useRef} from "react";
import "ol/ol.css";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import {Cluster, Vector as VectorSource} from "ol/source";
import GeoJSON from "ol/format/GeoJSON";
import {Vector as VectorLayer} from "ol/layer";
import {Fill, Stroke, Style, Text} from "ol/style";
import {Overlay} from "ol";
import DateUtil from "@ord-core/utils/date.util";
import {useTranslation} from "react-i18next";
import MapUtils from "@ord-core/utils/map.utils";
import {FullScreen} from "ol/control";
import LegendOpenLayer from "@ord-components/legend-openlayer/lengend";
import NumberUtil from "@ord-core/utils/number.util";
import {Geometry} from "ol/geom";
import {MaxZoomMap, MinZoomMap} from "@ord-core/AppConst";

interface DengueCaseMapProps {
    defaultCenter: number[];
    zoom: number;
    geoJsonPointData?: any;
    geoJsonPolygonData?: any;
    height?: string;
    typeReport?: 1 | 2
}

const DengueCaseMap: React.FC<DengueCaseMapProps> = (props: DengueCaseMapProps) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const popupRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<Map | null>(null);
    const viewRef = useRef<View | null>(null);
    const {t} = useTranslation('chart');
    const {t: tEnum} = useTranslation('enum');

    useEffect(() => {
        if (!mapRef.current) return;

        const baseLayer = new TileLayer({source: new OSM()});
        const vectorSource = new VectorSource({
            features: new GeoJSON().readFeatures(
                {
                    type: "FeatureCollection",
                    features: props.geoJsonPointData || [],
                }
            ),
        });

        const clusterSource = new Cluster({
            distance: 40,
            source: vectorSource
        });

        const extraLayer = new VectorLayer({
            source: clusterSource,
            style: function (feature) {
                return MapUtils.getColorPointFeatureCase(feature);
            }
        });

        const boundaryLayer = new VectorLayer({
            source: new VectorSource({
                features: new GeoJSON().readFeatures(
                    {type: "FeatureCollection", features: props.geoJsonPolygonData || []},
                    {featureProjection: "EPSG:3857"}
                ),
            }),
            style: (feature) => new Style({
                fill: new Fill({color: MapUtils.getColorBoundaryCase(feature.get("totalCases"), (feature.get("object")?.totalPopulation || 0))}),
                stroke: new Stroke({color: "#7f8c8d", width: 2}),
                text: new Text({
                    font: '13px Arial',
                    text: feature.get("name") + '\n' + ' ( ' + t('dashboardDengueCasePeople') + NumberUtil.formatNumber((feature.get("object")?.totalPopulation || 0)) + ')'
                        + '\n' + t('dashboardDengueCase') + NumberUtil.formatNumber(feature.get("totalCases")), // Lấy label từ dữ liệu GeoJSON
                    fill: new Fill({color: '#000'}),
                    stroke: new Stroke({color: '#fff', width: 2})
                })
            })
        });

        viewRef.current = new View({
            center: MapUtils.defaultPositionCenter(props.defaultCenter),
            zoom: props.zoom || 14,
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
            const features = map.getFeaturesAtPixel(event.pixel);
            if (features?.length > 0) {
                const cluster = features[0].get("features");
                if (cluster?.length === 1) {

                    const extent = features[0].getGeometry()?.getExtent()?.slice();
                    if (extent != null) {
                        map.getView().fit(extent, {
                            duration: 1000,
                            padding: [20, 20, 20, 20]
                        });
                    }

                    const feature = cluster[0];
                    const coordinates = feature.getGeometry().getCoordinates();
                    popupOverlay.setPosition(coordinates);

                    if (popupRef.current) {
                        popupRef.current.innerHTML = props.typeReport == 2 ? `
                        <b>${feature.get("name")}</b><br>
                        ${t("dashboardDengueCaseTotal")} <b> ${NumberUtil.formatNumber(feature.get("object")?.totalCase)} </b><br>
                        ${t("dashboardDengueCaseCritical")} <b> ${NumberUtil.formatNumber(feature.get("object")?.totalDengueCase)}</b><br>
                        ${t("dashboardDengueCaseDeath")} <b> ${NumberUtil.formatNumber(feature.get("object")?.totalDeath)}</b><br>
                        ` :
                            `<b>${feature.get("object")?.fullName}</b><br>
                        ${t("dashboardDengueCaseAge")} <b> ${feature.get("object")?.age || ""} </b><br>
                        ${t("dashboardDengueCaseGender")} <b>${feature.get("object")?.gender !== null ? tEnum('ComboEnum.GenderEnum.' + (feature.get("object")?.gender || 'OTHER')) : ""}</b><br>
                        ${t("dashboardDengueCaseStartDate")} <b> ${DateUtil.showWithFormat(feature.get("object")?.hospitalizationDate, 'dd/MM/yyyy')}</b><br>
                        ${t("dashboardDengueCaseEndDate")} <b> ${DateUtil.showWithFormat(feature.get("object")?.hospitalExitDate, 'dd/MM/yyyy')}</b><br>`;
                        popupRef.current.style.display = "block";
                    }
                } else {
                    const geometry = features[0].getGeometry() as Geometry;
                    const extent = geometry.getExtent().slice();
                    // for (let i = 1; i < features.length; i++) {
                    //     // @ts-ignore
                    //     map.extent.extend(extent, features[i].getGeometry().getExtent());
                    // }

                    map.getView().fit(extent, {
                        duration: 1000,
                        padding: [20, 20, 20, 20]
                    });

                    // popupOverlay.setPosition(undefined);
                    // if (popupRef.current) popupRef.current.style.display = "none";
                }
            } else {
                popupOverlay.setPosition(undefined);
                if (popupRef.current) popupRef.current.style.display = "none";
            }
        });

        mapInstance.current = map;
        return () => map.setTarget('');
    }, [props.geoJsonPointData, props.geoJsonPolygonData]);

    useEffect(() => {
        if (viewRef.current && Array.isArray(props.defaultCenter) && props.defaultCenter.length > 0) {
            viewRef.current.animate({
                center: MapUtils.defaultPositionCenter(props.defaultCenter),
                zoom: props.zoom,
                duration: 500
            });
        }
    }, [props.defaultCenter, props.zoom]);

    return (
        <div>
            <div ref={mapRef} style={{width: "100%", height: props?.height || "500px"}}/>
            <LegendOpenLayer legendTitle={t("dashboardDengueCase100k")}
                             legendWidth={100}
                             legendData={[
                                 {color: "rgb(251,233,190)", label: "0-20"},
                                 {color: "rgb(240,183,39)", label: "20-50"},
                                 {color: "rgb(240,129,39)", label: "50-100"},
                                 {color: "rgb(254,85,0)", label: "100-150"},
                                 {color: "rgb(215,55,50)", label: ">150"}
                             ]}/>
            <div
                ref={popupRef}
                style={{
                    position: "absolute",
                    backgroundColor: "white",
                    padding: "5px",
                    borderRadius: "4px",
                    display: "none",
                    width: "140px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
                }}
            />
        </div>
    );
};

export default DengueCaseMap;
