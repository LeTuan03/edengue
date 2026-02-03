import React, { useEffect, useState } from "react";
import {
    ResponsiveContainer,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    Line, LineChart, ReferenceLine,
} from "recharts";
import { DistrictData, WeatherData } from "@api/my-shop/index.defs";
import { ForecastInformationApiResourceService } from "@api/my-shop/ForecastInformationApiResourceService";
import dayjs from "dayjs";
import useUserValidation from "@ord-core/config/useUserValidation";
import { useStore } from "@ord-store/index";
import { useTranslation } from "react-i18next";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import ChartActions from "./ChartActions";

interface WeatherDailyChartProps {
    heightMap: number;
    provinceId?: string;
    // districtId?: string;
    communeId?: string;
}

const WeatherDailyChart: React.FC<WeatherDailyChartProps> = (props: WeatherDailyChartProps) => {
    const [weatherData, setWeatherData] = useState<(WeatherData | undefined)[]>([]);
    const { t } = useTranslation('chart');
    const { sessionStore } = useStore();
    useEffect(() => {
        const isValidUser = useUserValidation(props.provinceId, sessionStore?.appSession?.user);
        if (!isValidUser) {
            return;
        }
        const req =
        {
            body: {
                provinceId: props.provinceId,
                districtId: props.districtId,
                communeId: props.communeId,
            }
        };

        ForecastInformationApiResourceService.getWeatherDaily(req).then(result => {
            if (result?.data && result?.data?.length > 0) {
                const listData: (WeatherData | undefined)[] = result.data.flatMap((district: DistrictData) => district?.data);

                if (listData && listData?.length > 0) {
                    listData.forEach((item: (WeatherData | undefined)) => {
                        if (item) {
                            item.daily = dayjs(item.valid_time).format("DD/MM");
                            item.t2m_min = Math.round((item.t2m_min || 0) > 273.15 ? (item.t2m_min || 0) - 273.15 : 0);
                            item.rh_min = Math.round(item.rh_min || 0);
                        }
                    })
                }
                setWeatherData(listData);
            } else {
                setWeatherData([]);
            }
        });

    }, [props.provinceId, props.communeId, props.districtId]);

    const exportToImage = () => {
        const chartElement = document.getElementById('chart-container-daily');
        if (chartElement) {
            const cloned = chartElement.cloneNode(true) as HTMLElement;
    
            const wrapper = document.createElement('div');
            wrapper.setAttribute('data-theme', 'light'); // ép thành theme sáng
            wrapper.style.position = 'absolute';
            wrapper.style.left = '-9999px'; // tránh ảnh hưởng UI
            wrapper.appendChild(cloned);
            document.body.appendChild(wrapper);
    
            html2canvas(cloned, { backgroundColor: '#ffffff' }).then((canvas) => {
                const image = canvas.toDataURL('image/png');
                const link = document.createElement('a');
                link.href = image;
                link.download = t('chartWeatherDaily.png');
                link.click();
                document.body.removeChild(wrapper); // dọn dẹp sau khi export
            });
        }
    };
    


    const exportToPDF = () => {
        const chartElement = document.getElementById('chart-container-daily');
        if (chartElement) {
            const cloned = chartElement.cloneNode(true) as HTMLElement;
    
            const wrapper = document.createElement('div');
            wrapper.setAttribute('data-theme', 'light');
            wrapper.style.position = 'absolute';
            wrapper.style.left = '-9999px';
            wrapper.appendChild(cloned);
            document.body.appendChild(wrapper);
    
            html2canvas(cloned, { scale: 2, backgroundColor: '#ffffff' }).then((canvas) => {
                const imgData = canvas.toDataURL('image/png');
                const doc = new jsPDF();
                doc.addImage(imgData, 'PNG', 10, 10, 180, 100);
                doc.save(t('chartWeatherDaily.pdf'));
                document.body.removeChild(wrapper);
            });
        }
    };
    
    const topActions = [
        {
            title: t('Export as Image'),
            
            onClick: exportToImage,
        },
        {
            title: t('Export as PDF'),
         
            onClick: exportToPDF,
        },

    ];
    const isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark';
    return (
        <>
            <div id="chart-container-daily">
                <div className={"border"}>
                    <h1>{t('weatherDailyTitle')}</h1>
                    <ResponsiveContainer width="100%" height={props.heightMap}>
                        <LineChart data={weatherData} margin={{ top: 0, right: 0, left: 0, bottom: 30 }}>
                            <XAxis dataKey="daily"
                                interval={1} angle={-45} textAnchor="end"
                                label={{ value: "Ngày", position: "bottom", offset: 15 }} />
                            <YAxis yAxisId="left" domain={[10, 40]} label={{
                                value: t('weatherDailyTem'),
                                angle: -90,
                                position: "insideLeft"
                            }} />
                            <YAxis yAxisId="right" orientation="right" domain={[30, 100]} label={{
                                value: t('weatherDailyWet'),
                                angle: -90,
                                position: "insideRight"
                            }} />
                            <Tooltip 
                             contentStyle={isDarkMode ? {
                                backgroundColor: '#333',
                                borderColor: '#aaa',
                                color: '#fff',
                            } : undefined}
                            labelStyle={isDarkMode ? { color: '#fff' } : undefined}
                            itemStyle={isDarkMode ? { color: '#fff' } : undefined}/>
                            <Legend layout="horizontal" verticalAlign="top" align="center" />

                            <Line yAxisId="left" type="monotone" dataKey="t2m_min" stroke="#FFA500"
                                name={t('weatherDailyMinTem')} strokeWidth={2} />
                            <Line yAxisId="right" type="monotone" dataKey="rh_min" stroke="#6495ED"
                                name={t('weatherDailyMinWet')} strokeWidth={2} />

                            <ReferenceLine
                                yAxisId="left"
                                y={22}
                                stroke="orange"
                                strokeWidth={2}
                                label={{
                                    value: t('weatherDailyExpect'),
                                    position: "insideBottomRight",
                                    fill: "orange",
                                    fontSize: 14
                                }}
                            />
                            <ReferenceLine yAxisId="right" y={59} stroke="blue"
                                label={{ value: t('weatherDailyExpect2'), position: "insideTopLeft" }} />
                            <CartesianGrid strokeOpacity={0.7} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <ChartActions actions={topActions} />
        </>
    )
};

export default WeatherDailyChart;
