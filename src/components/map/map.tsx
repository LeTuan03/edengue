import React, {useEffect, useRef} from "react";
import "ol/ol.css";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import {fromLonLat, toLonLat} from "ol/proj";
import {Vector as VectorSource} from "ol/source";
import GeoJSON from "ol/format/GeoJSON";
import {Vector as VectorLayer} from "ol/layer";
import {Circle as CircleStyle, Fill, Stroke, Style, Text} from "ol/style";
import Utils from "@ord-core/utils/utils";
import HeatmapLayer from 'ol/layer/Heatmap';
import MapUtils from "@ord-core/utils/map.utils";
import {FullScreen} from "ol/control";
import {MaxZoomMap, MinZoomMap} from "@ord-core/AppConst";

export interface MapProps {
    defaultCenter: number[];
    zoom: number;
    onPointSelect?: any;
    geoJsonPointData?: any;
    height?: string;
}

const OpenLayersMap: React.FC<MapProps> = (props: MapProps) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<Map | null>(null);
    const viewRef = useRef<View | null>(null);

    useEffect(() => {
        if (!mapRef.current) return;

        const baseLayer = new TileLayer({source: new OSM()});
        const vectorSource = new VectorSource({
            features: new GeoJSON().readFeatures(
                {
                    type: "FeatureCollection",
                    features: [props.geoJsonPointData].filter(Boolean),
                }
            ),
        });

        let extraLayer: VectorLayer | HeatmapLayer | null = null;
        if (Utils.isNotNull(props.geoJsonPointData)) {
            extraLayer = new VectorLayer({
                source: vectorSource,
                style: new Style({
                    image: new CircleStyle({
                        radius: 8,
                        fill: new Fill({color: "red"}),
                        stroke: new Stroke({color: "white", width: 2}),
                    }),
                }),
            });
        }

        const boundaryLayer = new VectorLayer({
            source: new VectorSource({
                features: new GeoJSON().readFeatures(
                    {type: "FeatureCollection", features: MapUtils.hoangSaTruongSaPolygon() || []},
                    {featureProjection: "EPSG:3857"}
                ),
            }),
            style: (feature) => new Style({
                fill: new Fill({color: "rgb(245, 222, 179, 0.7)"}),
                stroke: new Stroke({color: "#7f8c8d", width: 2}),
                text: new Text({
                    font: '13px Arial',
                    text: feature.get("name"),
                    fill: new Fill({color: '#000'}),
                    stroke: new Stroke({color: '#fff', width: 2})
                })
            })
        });

        const defaultCenter = Array.isArray(props.defaultCenter) && props.defaultCenter.length > 0
            ? fromLonLat(props.defaultCenter)
            : fromLonLat([105.13466644, 10.74418354]);

        viewRef.current = new View({
            center: defaultCenter,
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

        mapInstance.current = map;
        return () => map.setTarget('');
    }, [props.geoJsonPointData]);


    useEffect(() => {
        if (viewRef.current && Array.isArray(props.defaultCenter) && props.defaultCenter.length > 0) {
            viewRef.current.animate({
                center: fromLonLat(props.defaultCenter),
                zoom: props.zoom,
                duration: 500
            });
        }
    }, [props.defaultCenter, props.zoom]);

    const selectedPositionRef = useRef<number[]>([]);
    useEffect(() => {
        if (!mapInstance.current) return;

        const handleMapClick = (event: any) => {
            const coordinates = toLonLat(event.coordinate);
            selectedPositionRef.current = coordinates; // Lưu vào useRef, không trigger re-render
            props.onPointSelect?.(coordinates); // Gọi callback nếu có
        };

        const map = mapInstance.current;

        map.on('pointermove', function (evt) {
            map.getTargetElement().style.cursor = 'pointer';
        });

        map.on("singleclick", handleMapClick);
        return () => map.un("singleclick", handleMapClick);
    }, [props.onPointSelect]);

    return (
        <div>
            <div ref={mapRef} style={{width: "100%", height: props?.height || "500px"}}/>
        </div>
    );
};

export default OpenLayersMap;
