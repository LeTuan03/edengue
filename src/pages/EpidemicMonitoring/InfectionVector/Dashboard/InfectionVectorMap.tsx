import React, {useEffect, useRef} from "react";
import "ol/ol.css";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import {fromLonLat} from "ol/proj";
import {Cluster, Vector as VectorSource} from "ol/source";
import GeoJSON from "ol/format/GeoJSON";
import {Vector as VectorLayer} from "ol/layer";
import {Circle, Fill, Stroke, Style, Text} from "ol/style";
import {Overlay} from "ol";
import {useTranslation} from "react-i18next";
import {FullScreen} from "ol/control";
import MapUtils from "@ord-core/utils/map.utils";
import {Modal, Table, TableColumnsType} from "antd";
import DateUtil from "@ord-core/utils/date.util";
import LegendOpenLayer, {LegendItem} from "@ord-components/legend-openlayer/lengend";
import tableUtil from "@ord-core/utils/table.util";
import {MaxZoomMap, MinZoomMap} from "@ord-core/AppConst";

interface InfectionVectorMapMapProps {
    defaultCenter: number[];
    zoom: number;
    geoJsonPointData?: any;
    geoJsonPolygonData?: any;
    height?: string;
    typeReport?: 1 | 2
}

const InfectionVectorMap: React.FC<InfectionVectorMapMapProps> = (props: InfectionVectorMapMapProps) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const popupRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<Map | null>(null);
    const viewRef = useRef<View | null>(null);
    const {t: tEnum} = useTranslation('enum');
    const [isModalOpen, setIsModalOpen] = React.useState(false);
    const [dataSource, setDataSource] = React.useState<any[]>([]);

    const [legendTitle, setLegendTitle] = React.useState("");
    const [legendData, setLegendData] = React.useState<LegendItem[]>([]);
    const {t} = useTranslation('chart');
    const columns:TableColumnsType<any> = tableUtil.getColumns([
        {title: "sttRow", dataIndex: "stt", key: "stt", width: 50, align: "center"},
        {title: "region", dataIndex: "communeName", key: "communeName", width: 150},
        {
            title: "startDate", dataIndex: "startDate", key: "startDate", width: 150,
            align: "center",
            render: (value: any) => {
                return DateUtil.showWithFormat(value, 'dd/MM/yyyy');
            }
        },
        {
            title: "endDate", dataIndex: "endDate", key: "endDate", width: 150,
            align: "center",
            render: (value: any) => {
                return DateUtil.showWithFormat(value, 'dd/MM/yyyy');
            }
        },
        {
            title: "numberOfCommunes",
            dataIndex: "numberOfCommunes",
            key: "numberOfCommunes",
            width: 150,
            align: "center",
        },
        {
            title: "numberOfParticipants",
            dataIndex: "numberOfParticipants",
            key: "numberOfParticipants",
            width: 150,
            align: "center",
        },

        {
            title: "participantsByGroup",
            children: [
                {
                    title: t('participantOfCommune'),
                    dataIndex: "participantOfCommune",
                    key: "participantOfCommune",
                    width: 150,
                    align: "center",
                },
                {
                    title: t('participantOfStudent'),
                    dataIndex: "participantOfStudent",
                    key: "participantOfStudent",
                    width: 150,
                    align: "center",
                },
                {
                    title: t('participantOfTeamLeader'),
                    dataIndex: "participantOfTeamLeader",
                    key: "participantOfTeamLeader",
                    width: 150,
                    align: "center",
                },
                {
                    title: t('participantOfFemale'),
                    dataIndex: "participantOfFemale",
                    key: "participantOfFemale",
                    width: 150,
                    align: "center",
                },
                {
                    title: t('participantOfYouthUnion'),
                    dataIndex: "participantOfYouthUnion",
                    key: "participantOfYouthUnion",
                    width: 150,
                    align: "center",
                },
                {
                    title: t('participantOfOther'),
                    dataIndex: "participantOfOther",
                    key: "participantOfOther",
                    width: 100,
                    align: "center",
                },
            ],
        },

        {
            title: "numberOfNonParticipants",
            dataIndex: "numberOfNonParticipants",
            key: "numberOfNonParticipants",
            width: 150,
            align: "center",
        },

        {
            title: "numberParticipatingHouseholds",
            dataIndex: "numberParticipatingHouseholds",
            key: "numberParticipatingHouseholds",
            width: 150,
            align: "center",
        },

        {
            title: "budget",
            dataIndex: "budget",
            key: "budget",
            width: 200,
            align: "center",
        },
    ],{ns:'chart'});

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
        let textColor = "white";
        const extraLayer = new VectorLayer({
            source: clusterSource,
            style: function (feature) {
                const size = feature.get('features').length;
                let fillColor;
                if (size >= 100) {

                    fillColor = '#cc0000'; // Red for size 100 and above
                    textColor = '#fff';
                } else if (size >= 50) {
                    fillColor = '#cc9900'; // Yellow for size 50 to 99
                    textColor = '#fff';
                } else {
                    fillColor = '#3399CC'; // Default color for size less than 5
                    textColor = '#fff';
                }

                return new Style({
                    image: new Circle({
                        radius: Math.min(10 + size, 20),
                        stroke: new Stroke({
                            color: '#fff'
                        }),
                        fill: new Fill({
                            color: fillColor // Use the color based on size
                        })
                    }),
                    text: new Text({
                        text: size > 1 ? size.toString() : '',
                        fill: new Fill({
                            color: textColor
                        })
                    })
                });
            }
        });

        const boundaryLayer = new VectorLayer({
            source: new VectorSource({
                features: new GeoJSON().readFeatures(
                    {type: "FeatureCollection", features: props.geoJsonPolygonData || []},
                    {featureProjection: "EPSG:3857"}
                ),
            }),
            style: (feature) => {
                const isInfectionReport = props.typeReport === 1;
                const objectData = feature.get("object") || {};
                const bi = objectData.bi !== undefined ? objectData.bi : '';
                const di = objectData.di !== undefined ? objectData.di : '';

                return new Style({
                    fill: new Fill({
                        color: isInfectionReport
                            ? MapUtils.getColorBoundaryInfectionVector(objectData)
                            : MapUtils.getColorBoundaryLarvae(feature.get('totalCases'))
                    }),
                    stroke: new Stroke({
                        color: "#7f8c8d",
                        width: 2
                    }),
                    text: new Text({
                        font: '12px Arial',
                        text: isInfectionReport && (bi > 0 || di > 0)
                            ? `${feature.get("name")} \nBI: ${bi} DI: ${di})`
                            : feature.get("name"),
                        fill: new Fill({ color: '#000' }),
                        stroke: new Stroke({ color: '#fff', width: 2 })
                    })
                });
            }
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
                    if ((props.typeReport === 1 && featuresInCluster.length === 1) || props.typeReport === 2)
                        map.getTargetElement().style.cursor = 'pointer'; // Indicate expandability
                }
            });
        });

        map.on("click", function (event) {
            const features = map.getFeaturesAtPixel(event.pixel);
            if (features?.length > 0) {
                const cluster = features[0].get("features");
                if (cluster?.length === 1 && props.typeReport === 1) {
                    const feature = cluster[0];
                    const coordinates = feature.getGeometry().getCoordinates();
                    popupOverlay.setPosition(coordinates);
                    if (popupRef.current) {
                        popupRef.current.innerHTML = `
              <b>${feature.get("name")}</b><br>
              ${t("householdInvestigation")} <b> ${feature.get("object")?.householdInvestigation} </b><br>
              BI: <b> ${feature.get("object")?.bi || ''} </b><br>
              DI: <b> ${feature.get("object")?.di || ''} </b><br>
               `;
                        popupRef.current.style.display = "block";
                    }
                } else if (cluster?.length >= 1 && props.typeReport === 2) {
                    const objectArray = cluster.map((item: any, index: number) => ({
                        stt: index + 1,  // STT bắt đầu từ 1
                        ...item.get('object')
                    }));
                    setDataSource(objectArray);
                    setDataSource(objectArray);

                    setIsModalOpen(true);
                } else {
                    popupOverlay.setPosition(undefined);
                    if (popupRef.current) popupRef.current.style.display = "none";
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
                center: fromLonLat(props.defaultCenter),
                zoom: props.zoom,
                duration: 500,
            });
        }
    }, [props.defaultCenter, props.zoom]);

    useEffect(() => {
        if (props.typeReport === 1) {
            setLegendTitle(t('biAndDi'));
            setLegendData([
                {color: "rgb(245, 222, 179)", label: t('vectoNoInvest')},
                {color: "rgb(240,129,39)", label: "BI < 20 và DI ≥ 0.5"},
                {color: "rgb(240,129,39)", label: "BI ≥ 20 và DI < 0.5"},
                {color: "rgba(0, 128, 0)", label: "BI <20 và DI < 0.5"},
                {color: "rgba(255, 0, 0)", label: "BI >= 20 và DI >= 0.5"}
            ])
        } else {
            setLegendTitle(t('larvaeCampaign'));
            setLegendData([
                {color: "rgb(245, 222, 179)", label: t('vectoNoInvest')},
                {color: "rgb(0,255,0)", label: t('vectoInvest')}])
        }
    }, [props.typeReport]);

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
                    width: "170px",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
                }}
            />
            <Modal
                title={t('listLarvaeCampaign')}
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                footer={null}
                width={1300}
            >
                {<Table columns={columns} bordered={true} dataSource={dataSource} rowKey="id"
                        pagination={false}></Table>}
            </Modal>

            <LegendOpenLayer legendTitle={legendTitle}
                             legendData={legendData}/>
        </div>
    );
};

export default InfectionVectorMap;
