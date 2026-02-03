import React, {useEffect, useRef} from "react";
import "ol/ol.css";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import {Vector as VectorSource} from "ol/source";
import GeoJSON from "ol/format/GeoJSON";
import {Vector as VectorLayer} from "ol/layer";
import {Fill, Stroke, Style, Text} from "ol/style";
import {Overlay} from "ol";
import MapUtils from "@ord-core/utils/map.utils";
import {FullScreen} from "ol/control";
import LegendOpenLayer, {LegendItem} from "@ord-components/legend-openlayer/lengend";
import Utils from "@ord-core/utils/utils";
import { useTranslation } from "react-i18next";
import {MaxZoomMap, MinZoomMap} from "@ord-core/AppConst";

export enum ChartForecastTypeEnum {
    INTERVENTION_NEEDED = 'INTERVENTION_NEEDED',
    OUTBREAK_RISK = 'OUTBREAK_RISK',
    CASES_FORECAST = 'CASES_FORECAST',
    CASES_FORECAST_PER_100K = 'CASES_FORECAST_PER_100K'
}

interface DengueCaseMapProps {
    defaultCenter: number[];
    zoom: number;
    geoJsonPolygonData?: any;
    height?: string;
    typeMap: ChartForecastTypeEnum
}

const ForecastInformationMap: React.FC<DengueCaseMapProps> = (props: DengueCaseMapProps) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const popupRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<Map | null>(null);
    const viewRef = useRef<View | null>(null);
    const [legendTitle, setLegendTitle] = React.useState("");
    const [legendData, setLegendData] = React.useState<LegendItem[]>([]);
    const {t} = useTranslation('forecast-information');

    useEffect(() => {
        if (!mapRef.current) return;

        const baseLayer = new TileLayer({source: new OSM()});
        const boundaryLayer = new VectorLayer({
            source: new VectorSource({
                features: new GeoJSON().readFeatures(
                    {type: "FeatureCollection", features: props.geoJsonPolygonData || []},
                    {featureProjection: "EPSG:3857"}
                ),
            }),
            style: (feature) => {
                return new Style({
                    fill: new Fill({color: MapUtils.getColorBoundaryForecastOutbreak(feature.get("object"), props.typeMap, feature.get("totalCases"))}),
                    stroke: new Stroke({color: "#7f8c8d", width: 2}),
                    text: new Text({
                        font: "12px Arial",
                        text: props.typeMap === ChartForecastTypeEnum.CASES_FORECAST || props.typeMap === ChartForecastTypeEnum.CASES_FORECAST_PER_100K
                            ? feature.get("name") + "\n" + (feature.get("object")?.pred_case_mean || "") + "\n" + '(' + (feature.get("object")?.high_risk_prob || '') + ')' :
                            feature.get("name"),
                        fill: new Fill({color: "#000"}),
                        stroke: new Stroke({color: "#fff"}),
                        textAlign: "center",
                        offsetY: -10,
                    }),
                });
            },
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

        const popupOverlay = new Overlay({
            element: popupRef.current!,
            positioning: "top-center",
            stopEvent: false,
            offset: [0, -15],
        });
        map.addOverlay(popupOverlay);

        map.on('pointermove', function (evt) {
            map.getTargetElement().style.cursor = '';
            map.forEachFeatureAtPixel(evt.pixel, function (feature) {
                if (feature.get('object')) {
                    map.getTargetElement().style.cursor = 'pointer'; // Indicate expandability
                }
            });
        });

        map.on("click", function (event) {
            const features = map.getFeaturesAtPixel(event.pixel);
            if (features?.length > 0) {
                if (features?.length === 1) {
                    const feature = features[0];
                    popupOverlay.setPosition(event.coordinate);

                    if (popupRef.current && Utils.isNotNull(feature.get("object"))) {
                        popupRef.current.innerHTML = `
                          ${t('pred_case_mean')}: <b> ${feature.get("object")?.pred_case_mean || ''} </b><br>
                          ${t('probability')}: <b> ${feature.get("object")?.probability || 0}</b><br>
                          ${t('postal')}: <b> ${feature.get("address")?.postal || ''}</b><br>`;
                        popupRef.current.style.display = "block";
                    } else {
                        popupOverlay.setPosition(undefined);
                        if (popupRef.current) popupRef.current.style.display = "none";
                    }
                }
            } else {
                popupOverlay.setPosition(undefined);
                if (popupRef.current) popupRef.current.style.display = "none";
            }
        });

        mapInstance.current = map;
        return () => map.setTarget('');
    }, [props.geoJsonPolygonData, props.typeMap]);

    useEffect(() => {
        if (viewRef.current && Array.isArray(props.defaultCenter) && props.defaultCenter.length > 0) {
            viewRef.current.animate({
                center: MapUtils.defaultPositionCenter(props.defaultCenter),
                zoom: props.zoom,
                duration: 500,
            });
        }
    }, [props.defaultCenter, props.zoom]);

    useEffect(() => {
        switch (props.typeMap) {
            case ChartForecastTypeEnum.INTERVENTION_NEEDED:
                setLegendTitle(t('intervention'));
                setLegendData([
                    {color: "rgb(211,47,47)", label: t('intervention_needed')},
                    {color: "rgb(245, 222, 179)", label: t('intervention_needed_not')},
                ])
                break;

            case ChartForecastTypeEnum.OUTBREAK_RISK:
                setLegendTitle(t('risk'));
                setLegendData([
                    {color: "rgb(211,47,47)", label: t('riskHigh')},
                    {color: "rgb(255,157,0)", label: t('riskMedium')},
                    {color: "rgb(56,142,60)", label: t('riskNo')},
                    {color: "rgb(245, 222, 179)", label: t('riskNoDetail')},
                ])
                break;

            case ChartForecastTypeEnum.CASES_FORECAST:
                setLegendTitle(t('forecast'));
                setLegendData([
                    {color: "rgb(251,233,190)", label: "0-20"},
                    {color: "rgb(240,183,39)", label: "20-50"},
                    {color: "rgb(240,129,39)", label: "50-100"},
                    {color: "rgb(254,85,0)", label: "100-150"},
                    {color: "rgb(215,55,50)", label: ">150"}
                ]);
                break;

            case ChartForecastTypeEnum.CASES_FORECAST_PER_100K: {
                setLegendTitle(t('forecastPer100'));
                setLegendData([
                    {color: "rgb(251,233,190)", label: "0-20"},
                    {color: "rgb(240,183,39)", label: "20-50"},
                    {color: "rgb(240,129,39)", label: "50-100"},
                    {color: "rgb(254,85,0)", label: "100-150"},
                    {color: "rgb(215,55,50)", label: ">150"}
                ]);
                break;
            }
        }
    }, [props.typeMap]);

    return (
        <div>
            <div ref={mapRef} style={{width: "100%", height: props?.height || "500px"}}/>
            <div
                ref={popupRef}
                style={{
                    position: "absolute",
                    backgroundColor: "white",
                    padding: "5px",
                    borderRadius: "4px",
                    display: "none",
                    width: "250px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
                }}
            />
            <LegendOpenLayer legendTitle={legendTitle}
                             legendWidth={160}
                             legendData={legendData}/>
        </div>
    );
};

export default ForecastInformationMap;
