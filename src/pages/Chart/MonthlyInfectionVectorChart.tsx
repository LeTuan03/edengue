import React, { useEffect, useState } from "react";
import {
    ResponsiveContainer,
    ComposedChart,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    Bar,
    Line,
} from "recharts";
import Utils from "@ord-core/utils/utils";
import { InformationInfectionVectorApiResourceService } from "@api/my-shop/InformationInfectionVectorApiResourceService";
import {
    InformationMonthChartDto,
    InformationMonthInfectionChartDto,
    InformationWeekChartDto
} from "@api/my-shop/index.defs";
import NumberUtil from "@ord-core/utils/number.util";
import useUserValidation from "@ord-core/config/useUserValidation";
import { useStore } from "@ord-store/index";
import { useTranslation } from "react-i18next";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import ChartActions from "./ChartActions";

interface MonthlyInfectionVectorChartData {
    month: number;
    normalCurve?: number;
    yearNowBI?: number;
    yearNowDI?: number;
    lastYearBI?: number;
    lastYearDI?: number;
}

interface MonthlyInfectionVectorChartProps {
    titleMap: string;
    heightMap: number;
    provinceId?: string;
    communeId?: string;
}

const MonthlyInfectionVectorChart: React.FC<MonthlyInfectionVectorChartProps> = (props: MonthlyInfectionVectorChartProps) => {
    const [dataMapMonth, setDataMapMonth] = useState<MonthlyInfectionVectorChartData[]>([]);
    const year = new Date().getFullYear();
    const { t } = useTranslation('chart');
    const { sessionStore } = useStore();
    const isValidUser = useUserValidation(props.provinceId, sessionStore?.appSession?.user);

    useEffect(() => {
        if (!isValidUser) {
            return;
        }

        const req =
        {
            body: {
                provinceId: props.provinceId,
                communeId: props.communeId,
            }
        };

        InformationInfectionVectorApiResourceService.getMonthChart(req).then((data) => {
            setDataMapMonth(transformMonthInfectionVectorData(data));
        });

    }, [props.provinceId, props.communeId]);

    const transformMonthInfectionVectorData = (data: InformationMonthInfectionChartDto[]): MonthlyInfectionVectorChartData[] => {
        let dataMonthChartData: MonthlyInfectionVectorChartData[] = [];
        const year = new Date().getFullYear();
        for (let i = 1; i <= 12; i++) {
            const months = data.filter((it: InformationMonthChartDto) => {
                return it?.month === i;
            })

            if (Utils.isNotNull(months) && months.length > 0) {
                dataMonthChartData.push({
                    month: i,
                    normalCurve: months.find((it: InformationWeekChartDto) => {
                        return it?.year == year
                    })?.normalCurve,
                    yearNowBI: months.find((it: InformationMonthChartDto) => {
                        return it?.year == year
                    })?.bi,
                    yearNowDI: months.find((it: InformationMonthChartDto) => {
                        return it?.year == year
                    })?.di,
                    lastYearBI: months.find((it: InformationMonthChartDto) => {
                        return it?.year == year - 1
                    })?.bi,
                    lastYearDI: months.find((it: InformationMonthChartDto) => {
                        return it?.year == year - 1
                    })?.di,
                })
            }
        }

        return dataMonthChartData;
    };
    const exportToImage = () => {
        const chartElement = document.getElementById('chart-container2');
        if (chartElement) {
            // Clone node và ép theme light
            const cloned = chartElement.cloneNode(true) as HTMLElement;

            const wrapper = document.createElement('div');
            wrapper.setAttribute('data-theme', 'light'); 
            wrapper.style.position = 'absolute';
            wrapper.style.left = '-9999px'; 
            wrapper.appendChild(cloned);
            document.body.appendChild(wrapper);

            html2canvas(cloned, { backgroundColor: '#ffffff' }).then((canvas) => {
                const image = canvas.toDataURL('image/png');
                const link = document.createElement('a');
                link.href = image;
                link.download = t('chartVectorMonth.png');
                link.click();
                document.body.removeChild(wrapper); 
            });
        }
    };



    const exportToPDF = () => {
        const chartElement = document.getElementById('chart-container2');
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
                doc.save(t('chartVectorMonth.pdf'));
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
            <div
                id="chart-container2"
                style={{ overflowX: "auto", width: "100%" }}
            >
                <div style={{ minWidth: 600 }}>
                    <h3 style={{ textAlign: "center", marginBottom: "10px",   fontSize: "20px", fontWeight: "700", color: "#002a52"}}>
                        {props.titleMap}
                    </h3>
                    <ResponsiveContainer width="100%" height={props.heightMap}>
                        <ComposedChart
                            data={dataMapMonth}
                            margin={{ right: 0, left: 30, bottom: 20 }}
                        >
                            <CartesianGrid strokeOpacity={0.7} />
                            <XAxis
                                dataKey="month"
                                name="Tháng"
                                interval={1}
                                textAnchor="end"
                                label={{ value: t("month"), position: "bottom", offset: 5 }}
                            />
                            {/* <YAxis
                                tickFormatter={(number) => NumberUtil.formatNumber(number)}
                                label={{
                                    value: t("value"),
                                    angle: -90,
                                    position: "insideLeft",
                                    offset: 10,
                                    dx: -15,
                                }}
                            /> */}
                            <Tooltip
                                formatter={(value: any) => NumberUtil.formatNumber(value)}
                                contentStyle={
                                    isDarkMode
                                        ? {
                                            backgroundColor: "#333",
                                            borderColor: "#aaa",
                                            color: "#fff",
                                        }
                                        : undefined
                                }
                                labelStyle={isDarkMode ? { color: "#fff" } : undefined}
                                itemStyle={isDarkMode ? { color: "#fff" } : undefined}
                            />

                            <Bar
                                dataKey="lastYearBI"
                                fill="#f1c40f"
                                name={`BI - ${year - 1}`}
                            />
                            <Line
                                type="monotone"
                                dataKey="lastYearDI"
                                stroke="#7f8c8d"
                                strokeWidth={2}
                                dot={{ r: 3 }}
                                name={`DI - ${year - 1}`}
                            />

                            <Bar
                                dataKey="yearNowBI"
                                fill="#2980b9"
                                name={`BI - ${year}`}
                            />
                            <Line
                                type="monotone"
                                dataKey="yearNowDI"
                                stroke="#34495e"
                                strokeWidth={2}
                                dot={{ r: 3 }}
                                name={`DI - ${year}`}
                            />

                            <Line
                                type="monotone"
                                dataKey="normalCurve"
                                stroke="#B22222"
                                strokeWidth={2}
                                dot={{ r: 3 }}
                                name={t("dashboardNormalCurve")}
                            />
                            <Legend
                                layout="horizontal"
                                verticalAlign="top"
                                align="center"
                                wrapperStyle={{ marginBottom: 10 }}
                            />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <ChartActions actions={topActions} />
        </>

    )
};

export default MonthlyInfectionVectorChart;
