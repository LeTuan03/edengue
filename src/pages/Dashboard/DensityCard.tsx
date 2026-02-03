import { Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import { useTranslation } from "react-i18next";
import { VectorByMonthDashboardChartDto } from "@api/my-shop/index.defs";
import { ResponsiveContainer } from "recharts";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import ChartActions from "./ChartActions";
import React from "react";

interface InputProps {
    dataVectorCurrent?: VectorByMonthDashboardChartDto[];
}
const colorScale = [80, 70, 60, 50, 40, 30, 20];
const colors = ["#0a0742", "#112f77", "#1f5ba3", "#4b91c9", "#8dc4e6", "#c7e7f5", "#ffffcc"];
const getColor = (value: any) => {
    if (value === null) return "#ffffff";
    for (let i = 0; i < colorScale.length; i++) {
        if (value >= colorScale[i]) return colors[i];
    }
    return colors[colors.length - 1];
};

const HeatmapChart = (props: InputProps) => {
    const { t } = useTranslation('chart');
    const columns = [t('larvae'), t('mosquito')];
    const exportToImage = () => {
        const chartElement = document.getElementById('chart-container-DensityCard');
        if (chartElement) {
            const cloned = chartElement.cloneNode(true) as HTMLElement;

            // ⚠️ Remove overflowX and set width auto
            cloned.style.overflow = 'visible';
            cloned.style.width = 'fit-content';

            const wrapper = document.createElement('div');
            wrapper.style.position = 'absolute';
            wrapper.style.left = '-9999px';
            wrapper.style.top = '0';
            wrapper.style.zIndex = '-1';
            wrapper.appendChild(cloned);
            document.body.appendChild(wrapper);

            html2canvas(cloned, { backgroundColor: '#ffffff' }).then((canvas) => {
                const image = canvas.toDataURL('image/png');
                const link = document.createElement('a');
                link.href = image;
                link.download = t('chartDensityCard.png');
                link.click();
                document.body.removeChild(wrapper);
            });
        }
    };

    const exportToPDF = () => {
        const chartElement = document.getElementById('chart-container-DensityCard');
        if (chartElement) {
            const cloned = chartElement.cloneNode(true) as HTMLElement;

            cloned.style.overflow = 'visible';
            cloned.style.width = 'fit-content';

            const wrapper = document.createElement('div');
            wrapper.style.position = 'absolute';
            wrapper.style.left = '-9999px';
            wrapper.style.top = '0';
            wrapper.style.zIndex = '-1';
            wrapper.appendChild(cloned);
            document.body.appendChild(wrapper);

            html2canvas(cloned, { scale: 2, backgroundColor: '#ffffff' }).then((canvas) => {
                const imgData = canvas.toDataURL('image/png');
                const doc = new jsPDF({
                    orientation: 'landscape',
                    unit: 'px',
                    format: [canvas.width, canvas.height]
                });
                doc.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
                doc.save(t('chartDensityCard.pdf'));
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
    return (
        <>
            <div id="chart-container-DensityCard">
                <ResponsiveContainer width="100%" height={510}>
                    <div>
                        <Row gutter={10}>
                            <h3 style={{
                                textAlign: "center", width: "100%", marginBottom: "100px", fontSize: "20px",
                                fontWeight: "700",
                                color: "#002a52",
                            }}>
                                {t('dashboardDensity')}
                            </h3>
                            <ColSpanResponsive span={2}>
                                <text offset="5" transform="rotate(-90, 10, 123)" x="10" y="123"
                                    className="recharts-text recharts-label" text-anchor="start" fill="#808080">
                                    <tspan x="10" dy="0.355em">{t('attribute')}</tspan>
                                </text>
                            </ColSpanResponsive>

                            <ColSpanResponsive span={18}>
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                        flexDirection: "column",
                                        width: "100%",
                                        overflowX: "auto",
                                    }}
                                >
                                    <div
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns: "minmax(100px, 1fr) repeat(2, minmax(100px, 1fr))",
                                            textAlign: "center",
                                            fontWeight: "bold",
                                            width: "100%",
                                            gap: "4px"
                                        }}
                                    >
                                        {props?.dataVectorCurrent?.map((rowLabel, rowIndex) => (
                                            <React.Fragment key={`row-${rowIndex}`}>
                                                <div
                                                    style={{
                                                        padding: "10px",
                                                        backgroundColor: "white",
                                                        fontWeight: "bold",
                                                        wordBreak: "break-word"
                                                    }}
                                                >
                                                    {rowLabel.name}
                                                </div>
                                                <div
                                                    style={{
                                                        height: "60px",
                                                        backgroundColor: getColor(rowLabel.larvae),
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        color: "#fff",
                                                        fontWeight: "bold"
                                                    }}
                                                >
                                                    {rowLabel.larvae ?? ""}
                                                </div>
                                                <div
                                                    style={{
                                                        height: "60px",
                                                        backgroundColor: getColor(rowLabel.mosquito),
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        color: "#fff",
                                                        fontWeight: "bold"
                                                    }}
                                                >
                                                    {rowLabel.mosquito ?? ""}
                                                </div>
                                            </React.Fragment>
                                        ))}
                                        <div></div>
                                        {columns.map((col, index) => (
                                            <div
                                                key={index + col}
                                                style={{
                                                    padding: "10px",
                                                    backgroundColor: "white",
                                                    fontWeight: "bold"
                                                }}
                                            >
                                                {col}
                                            </div>
                                        ))}
                                    </div>
                                    <div
                                        style={{
                                            marginTop: "10px",
                                            fontWeight: "bold",
                                            textAlign: "center",
                                            width: "100%"
                                        }}
                                    >
                                        {t('dashboardDensityType')}
                                    </div>
                                </div>
                            </ColSpanResponsive>

                            <ColSpanResponsive span={4}>
                                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                                    {colorScale.map((value, index) => (
                                        <div key={index + value} style={{ display: "flex", alignItems: "center" }}>
                                            <div style={{
                                                width: "20px",
                                                height: "35px",
                                                backgroundColor: colors[index],
                                                marginRight: "5px"
                                            }}></div>
                                            <span>{value}</span>
                                        </div>
                                    ))}
                                </div>
                            </ColSpanResponsive>
                        </Row>
                    </div>
                </ResponsiveContainer>
            </div>
            <div style={{ marginTop: 38 }}>
                <ChartActions actions={topActions} />
            </div>
        </>
    );
};

export default HeatmapChart;
