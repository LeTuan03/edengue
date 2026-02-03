import { Form, Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import { useTranslation } from "react-i18next";
import { CasebyMonthDashboardChartDto } from "@api/my-shop/index.defs";
import { ResponsiveContainer } from "recharts";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import ChartActions from "./ChartActions";
import React from "react";


interface InputProps {
    dataCaseMonth?: CasebyMonthDashboardChartDto[];
}
const columns = ["DENV-1", "DENV-2", "DENV-3", "DENV-4"];
const colorScale = [70, 60, 50, 40, 30, 20, 10];
const colors = ["#fde725", "#aadc32", "#5ec962", "#21918c", "#3b528b", "#440154", "#330066"];

const getColor = (value: any) => {
    for (let i = 0; i < colorScale.length; i++) {
        if (value >= colorScale[i]) return colors[i];
    }
    return colors[colors.length - 1];
};

const HeatmapChart = (props: InputProps) => {
    const { t } = useTranslation('chart');

    const exportToImage = () => {
        const chartElement = document.getElementById('chart-container-Relationship');
        if (chartElement) {
            const cloned = chartElement.cloneNode(true) as HTMLElement;

            const wrapper = document.createElement('div');
            wrapper.setAttribute('data-theme', 'light'); // ép theme sáng cho bản clone
            wrapper.style.position = 'absolute';
            wrapper.style.left = '-9999px'; // tránh ảnh hưởng giao diện chính
            wrapper.appendChild(cloned);
            document.body.appendChild(wrapper);

            html2canvas(cloned, { backgroundColor: '#ffffff' }).then((canvas) => {
                const image = canvas.toDataURL('image/png');
                const link = document.createElement('a');
                link.href = image;
                link.download = t('chartRelationship.png');
                link.click();
                document.body.removeChild(wrapper); // cleanup sau khi export
            });
        }
    };


    const exportToPDF = () => {
        const chartElement = document.getElementById('chart-container-Relationship');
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
                doc.save(t('chartRelationship.pdf'));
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
            <div id="chart-container-Relationship">
                <Row gutter={10} >
                    <h3 style={{
                        display: "flex", justifyContent: "center", alignItems: "center", width: "100%", marginBottom: "10px", fontSize: "20px",
                        fontWeight: "700",
                        color: "#002a52",
                    }}>{t('dashboardHeatmap')}</h3>
                    <ColSpanResponsive span={19}>
                        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "minmax(100px, 1fr) repeat(4, minmax(80px, 1fr))", // responsive 5 cột
                                    textAlign: "center",
                                    alignItems: "center",
                                    fontWeight: "bold",
                                    width: "100%",
                                    gap: "4px",
                                    overflowX: "auto"
                                }}
                            >
                                {props?.dataCaseMonth?.map((month, rowIndex) => (
                                    <React.Fragment key={`month-${month?.month}`}>
                                        <div style={{
                                            padding: "10px",
                                            backgroundColor: "white",
                                            fontWeight: "bold",
                                            wordBreak: "break-word"
                                        }}>
                                            {t('month')} {month?.month}
                                        </div>
                                        {[month?.dv1, month?.dv2, month?.dv3, month?.dv4].map((val, i) => (
                                            <div
                                                key={`cell-${rowIndex}-${i}`}
                                                style={{
                                                    width: "100%",
                                                    minWidth: "60px",
                                                    height: "80px",
                                                    backgroundColor: getColor(val),
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    color: "#fff",
                                                    fontWeight: "bold"
                                                }}
                                            >
                                                {val ?? ""}
                                            </div>
                                        ))}
                                    </React.Fragment>
                                ))}
                                <div></div>
                                {columns.map((col, index) => (
                                    <div
                                        key={index}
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

                            <div style={{ marginTop: "10px", fontWeight: "bold", marginLeft: "70px" }}>{t('dashboardVirusType')}</div>
                        </div>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={5}>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "0px" }}>
                            {colorScale.map((value, index) => (
                                <div key={index} style={{ display: "flex", alignItems: "center" }}>
                                    <div style={{ width: "20px", height: "43px", backgroundColor: colors[index], marginRight: "5px" }}></div>
                                    <span>{value}</span>
                                </div>
                            ))}
                        </div>
                    </ColSpanResponsive>
                </Row>

            </div>

            <ChartActions actions={topActions} />
        </>
    );
};

export default HeatmapChart;
