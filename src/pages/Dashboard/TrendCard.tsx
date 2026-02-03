import { DashboardApiResourceService } from "@api/my-shop/DashboardApiResourceService";
import { VectorByYearDashboardChartDto } from "@api/my-shop/index.defs";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";
import ChartActions from "./ChartActions";

interface InputProps {
    provinceId?: string;
    // districtId?: string;
    communeId?: string;
}

const CustomLineChart = (props: InputProps) => {
    const { t } = useTranslation("chart");
    const [data, setData] = useState<VectorByYearDashboardChartDto[]>([]);

    useEffect(() => {
        DashboardApiResourceService.vectorByYear({
            body: {
                provinceId: props.provinceId,
                districtId: props.districtId,
                communeId: props.communeId,
            },
        }).then((result) => {
            setData(result);
        });
    }, [props.provinceId, props.districtId, props.communeId]);

    const exportToImage = () => {
        const chartElement = document.getElementById("chart-container-TrentCard");
        if (chartElement) {
            const cloned = chartElement.cloneNode(true) as HTMLElement;

            const wrapper = document.createElement("div");
            wrapper.setAttribute("data-theme", "light");
            wrapper.style.position = "absolute";
            wrapper.style.left = "-9999px";
            wrapper.appendChild(cloned);
            document.body.appendChild(wrapper);

            html2canvas(cloned, { backgroundColor: "#ffffff" }).then((canvas) => {
                const image = canvas.toDataURL("image/png");
                const link = document.createElement("a");
                link.href = image;
                link.download = t("chartTrentCard.png");
                link.click();
                document.body.removeChild(wrapper);
            });
        }
    };

    const exportToPDF = () => {
        const chartElement = document.getElementById("chart-container-TrentCard");
        if (chartElement) {
            const cloned = chartElement.cloneNode(true) as HTMLElement;

            const wrapper = document.createElement("div");
            wrapper.setAttribute("data-theme", "light");
            wrapper.style.position = "absolute";
            wrapper.style.left = "-9999px";
            wrapper.appendChild(cloned);
            document.body.appendChild(wrapper);

            html2canvas(cloned, { scale: 2, backgroundColor: "#ffffff" }).then(
                (canvas) => {
                    const imgData = canvas.toDataURL("image/png");
                    const doc = new jsPDF();
                    doc.addImage(imgData, "PNG", 10, 10, 180, 100);
                    doc.save(t("chartTrentCard.pdf"));
                    document.body.removeChild(wrapper);
                }
            );
        }
    };

    const topActions = [
        {
            title: t("Export as Image"),
            onClick: exportToImage,
        },
        {
            title: t("Export as PDF"),
            onClick: exportToPDF,
        },
    ];

    const isDarkMode =
        document.documentElement.getAttribute("data-theme") === "dark";

    return (
        <>
            <div
                id="chart-container-TrentCard"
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
                        {t("dashboardTrend")}
                    </h3>
                    <ResponsiveContainer width="100%" height={400}>
                        <LineChart
                            data={data}
                            margin={{ top: 20, right: 30, left: 20, bottom: 30 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                                dataKey="name"
                                label={{ value: t("month"), position: "bottom" }}
                            />
                            <YAxis
                                label={{
                                    value: t("value"),
                                    angle: -90,
                                    position: "insideLeft",
                                    dx: -15,
                                }}
                            />
                            <Tooltip
                                formatter={(value, name: string) => [value, t(name)]}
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
                            <Legend
                                formatter={(value: string) => t(value)}
                                verticalAlign="bottom"
                                wrapperStyle={{ paddingTop: 20 }}
                            />
                            <Line
                                type="monotone"
                                dataKey="lqbi"
                                stroke="blue"
                                strokeWidth={2}
                                dot={{ r: 5 }}
                            />
                            <Line
                                type="monotone"
                                dataKey="lqhi"
                                stroke="green"
                                strokeWidth={2}
                                dot={{ r: 5 }}
                            />
                            <Line
                                type="monotone"
                                dataKey="lqci"
                                stroke="orange"
                                strokeWidth={2}
                                dot={{ r: 5 }}
                            />
                            <Line
                                type="monotone"
                                dataKey="mhi"
                                stroke="red"
                                strokeWidth={2}
                                dot={{ r: 5 }}
                            />
                            <Line
                                type="monotone"
                                dataKey="mdi"
                                stroke="purple"
                                strokeWidth={2}
                                dot={{ r: 5 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <ChartActions actions={topActions} />
        </>
    );
};

export default CustomLineChart;
