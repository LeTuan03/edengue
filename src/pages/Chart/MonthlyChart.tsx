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
import { InformationOfCaseApiResourceService } from "@api/my-shop/InformationOfCaseApiResourceService";
import Utils from "@ord-core/utils/utils";
import { InformationOutbreakApiResourceService } from "@api/my-shop/InformationOutbreakApiResourceService";
import {
    InformationMonthChartDto,
    InformationWeekChartDto
} from "@api/my-shop/index.defs";
import NumberUtil from "@ord-core/utils/number.util";
import useUserValidation from "@ord-core/config/useUserValidation";
import { useStore } from "@ord-store/index";
import { useTranslation } from "react-i18next";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import ChartActions from "./ChartActions";

export interface MonthlyChartData {
    month: number;
    normalCurve?: number;
    yearNow?: number;
    lastYear?: number;
}

interface MonthlyChartProps {
    typeData: 'CASES' | 'OUTBREAK',
    titleMap: string;
    heightMap: number;
    provinceId?: string;
    // districtId?: string;
    communeId?: string;
}

const MonthlyChart: React.FC<MonthlyChartProps> = (props: MonthlyChartProps) => {
    const [dataMapMonth, setDataMapMonth] = useState<MonthlyChartData[]>([]);
    const year = new Date().getFullYear();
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
                // districtId: props.districtId,
                communeId: props.communeId,
            }
        };

        switch (props.typeData) {
            case 'CASES':
                InformationOfCaseApiResourceService.getMonthChart(req).then((data) => {
                    setDataMapMonth(transformMonthData(data));
                });
                break;
            case 'OUTBREAK':
                InformationOutbreakApiResourceService.getMonthChart(req).then((data) => {
                    setDataMapMonth(transformMonthData(data));
                });
                break;
        }
    }, [props.provinceId, props.communeId, props.typeData]);


    const transformMonthData = (data: InformationMonthChartDto[]): MonthlyChartData[] => {
        let dataMonthChartData: MonthlyChartData[] = [];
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
                    yearNow: months.find((it: InformationMonthChartDto) => {
                        return it?.year == year
                    })?.total,
                    lastYear: months.find((it: InformationMonthChartDto) => {
                        return it?.year == year - 1
                    })?.total,
                })
            }
        }

        return dataMonthChartData;
    };
    const exportToImage = () => {
        const chartElement = document.getElementById(
            props.typeData === 'CASES' ? 'chart-container-cases1' : 'chart-container-outbreak1'
        );
        if (chartElement) {
            // Clone DOM node
            const cloned = chartElement.cloneNode(true) as HTMLElement;

            // Tạo wrapper để đặt attribute theme cho toàn cây DOM
            const wrapper = document.createElement('div');
            wrapper.setAttribute('data-theme', 'light'); // ép theme light
            wrapper.style.position = 'absolute';
            wrapper.style.left = '-9999px'; // ẩn khỏi màn hình
            wrapper.appendChild(cloned);
            document.body.appendChild(wrapper);

            html2canvas(cloned, { backgroundColor: '#ffffff' }).then((canvas) => {
                const image = canvas.toDataURL('image/png');
                const link = document.createElement('a');
                link.href = image;
                link.download = props.typeData === 'CASES' ? t('chartMonth.png') : t('chartOutbreak.png');
                link.click();
                document.body.removeChild(wrapper); // cleanup
            });
        }
    };


    const exportToPDF = () => {
        const chartElement = document.getElementById(
            props.typeData === 'CASES' ? 'chart-container-cases1' : 'chart-container-outbreak1'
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
                doc.save(props.typeData === 'CASES' ? t('chartMonth.pdf') : t('chartOutbreak.pdf'));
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
                        ? "chart-container-cases1"
                        : "chart-container-outbreak1"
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
                            <YAxis
                                tickFormatter={(n: number) => `${n}`}
                                label={{
                                    value: t("value"),
                                    angle: -90,
                                    position: "insideLeft",
                                    offset: 10,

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
                            <Bar dataKey="yearNow" fill="#2980b9" name={year} stackId="a" />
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

export default MonthlyChart;
