import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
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
import { InformationOfCaseApiResourceService } from "@api/my-shop/InformationOfCaseApiResourceService";
import { InformationOutbreakApiResourceService } from "@api/my-shop/InformationOutbreakApiResourceService";
import { InformationWeekChartDto } from "@api/my-shop/index.defs";
import Utils from "@ord-core/utils/utils";
import NumberUtil from "@ord-core/utils/number.util";
import useUserValidation from "@ord-core/config/useUserValidation";
import { useStore } from "@ord-store/index";
import html2canvas from "html2canvas";
import jsPDF from 'jspdf';
import ChartActions from "./ChartActions";

export interface WeeklyChartData {
    week: number;
    normalCurve?: number;
    yearNow?: number;
    lastYear?: number;
}

interface WeeklyChartProps {
    typeData: 'CASES' | 'OUTBREAK',
    titleMap: string;
    heightMap: number;
    provinceId?: string;
    districtId?: string;
    communeId?: string;
}

const WeeklyChart: React.FC<WeeklyChartProps> = (props: WeeklyChartProps) => {
    const { t } = useTranslation('chart');
    const [dataMapWeek, setDataMapWeek] = useState<WeeklyChartData[]>([]);
    const year = new Date().getFullYear();

    const { sessionStore } = useStore();
    const isValidUser = useUserValidation(props.provinceId, sessionStore?.appSession?.user);

    useEffect(() => {
        if (!isValidUser) {
            return;
        }
        const req = {
            body: {
                provinceId: props.provinceId,
                // districtId: props.districtId,
                communeId: props.communeId,
            }
        };

        switch (props.typeData) {
            case 'CASES':
                InformationOfCaseApiResourceService.getWeekChart(req).then((data) => {
                    setDataMapWeek(transformWeekData(data));
                });
                break;
            case 'OUTBREAK':
                InformationOutbreakApiResourceService.getWeekChart(req).then((data) => {
                    setDataMapWeek(transformWeekData(data));
                });
                break;
        }
    }, [props.provinceId, props.communeId, props.typeData]);

    const transformWeekData = (data: InformationWeekChartDto[]): WeeklyChartData[] => {
        const year = new Date().getFullYear();
        let dataWeekChartData: WeeklyChartData[] = [];
        for (let i = 1; i <= 52; i++) {
            const weeks = data.filter((it: InformationWeekChartDto) => {
                return it?.week === i;
            })

            if (Utils.isNotNull(weeks) && weeks.length > 0) {
                dataWeekChartData.push({
                    week: i,
                    normalCurve: weeks.find((it: InformationWeekChartDto) => {
                        return it?.year == year
                    })?.normalCurve,
                    yearNow: weeks.find((it: InformationWeekChartDto) => {
                        return it?.year == year
                    })?.total,
                    lastYear: weeks.find((it: InformationWeekChartDto) => {
                        return it?.year == year - 1
                    })?.total,
                })
            }
        }

        return dataWeekChartData;
    };


    const exportToImage = () => {
        const chartElement = document.getElementById(
            props.typeData === 'CASES' ? 'chart-container-cases2' : 'chart-container-outbreak2'
        );
        if (chartElement) {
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
                link.download = props.typeData === 'CASES' ? t('chartWeek.png') : t('chartOutbreak.png');
                link.click();
                document.body.removeChild(wrapper);
            });
        }
    };


    const exportToPDF = () => {
        const chartElement = document.getElementById(
            props.typeData === 'CASES' ? 'chart-container-cases2' : 'chart-container-outbreak2'
        );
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
                doc.save(props.typeData === 'CASES' ? t('chartWeek.pdf') : t('chartOutbreak.pdf'));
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
                id={
                    props.typeData === "CASES"
                        ? "chart-container-cases2"
                        : "chart-container-outbreak2"
                }
                style={{ overflowX: "auto", width: "100%" }}
            >
                <div style={{ minWidth: 600 }}>
                    <h3
                        style={{
                            textAlign: "center",
                            marginBottom: 10,
                            fontSize: "20px",
                            fontWeight: "700",
                            color: "#002a52",
                        }}
                    >
                        {props.titleMap}
                    </h3>

                    <ResponsiveContainer width="100%" height={props.heightMap}>
                        <ComposedChart
                            data={dataMapWeek}
                            margin={{ top: 20, right: 30, left: 30, bottom: 20 }}
                        >
                            <CartesianGrid strokeOpacity={0.7} />
                            <XAxis
                                dataKey="week"
                                name="Tuần"
                                interval={1}
                                textAnchor="end"
                                label={{ value: t("week"), position: "bottom", offset: 5 }}
                            />
                            <YAxis
                                tickFormatter={(n: number) => `${n}`}
                                label={{
                                    value: t("value"),
                                    angle: -90,
                                    position: "insideLeft",
                                    offset: 10,
                                    dx: -50,
                                }}
                            />
                            <Tooltip
                                formatter={(v: any) => NumberUtil.formatNumber(v)}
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
                                dataKey="lastYear"
                                fill="#f1c40f"
                                name={year - 1}
                                stackId="a"
                            />
                            <Bar
                                dataKey="yearNow"
                                fill="#2980b9"
                                name={year}
                                stackId="a"
                            />
                            {props.typeData !== "OUTBREAK" && (
                                <Line
                                    type="monotone"
                                    dataKey="normalCurve"
                                    stroke="#D35400"
                                    strokeWidth={2}
                                    dot={{ r: 3 }}
                                    name={t("dashboardNormalCurve")}
                                />
                            )}
                            <Legend
                                layout="horizontal"
                                verticalAlign="top"
                                align="center"
                                wrapperStyle={{ marginBottom: 20 }}
                            />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <ChartActions actions={topActions} />
        </>

    );
};

export default WeeklyChart;
