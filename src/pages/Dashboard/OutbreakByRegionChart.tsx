import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer, LabelList } from "recharts";
import { OutbreakDashboardChartDto, TypeFilterDashboardEnum } from "@api/my-shop/index.defs";
import { DashboardApiResourceService } from "@api/my-shop/DashboardApiResourceService";
import NumberUtil from "@ord-core/utils/number.util";
import { useStore } from "@ord-store/index";
import useUserValidation from "@ord-core/config/useUserValidation";
import { useTranslation } from "react-i18next";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import ChartActions from "./ChartActions";

interface OutbreakByRegionChartProps {
    provinceId?: string;
    // districtId?: string;
    communeId?: string;
    typeFilter: TypeFilterDashboardEnum,
    month?: number,
    week?: number
}

const OutbreakByRegionChart: React.FC<OutbreakByRegionChartProps> = (props) => {
    const [outbreakData, setOutbreakData] = useState<OutbreakDashboardChartDto[]>([]);
    const { sessionStore } = useStore();
    const { t } = useTranslation('chart');
    useEffect(() => {
        const isValidUser = useUserValidation(props.provinceId, sessionStore?.appSession?.user);
        if (!isValidUser) {
            return;
        }

        if (props.typeFilter == TypeFilterDashboardEnum.SELECT_MONTH && props.month == null) {
            return;
        }
        if (props.typeFilter == TypeFilterDashboardEnum.SELECT_WEEK && props.week == null) {
            return;
        }

        const reqWeek =
        {
            body: {
                provinceId: props.provinceId,
                districtId: props.districtId,
                communeId: props.communeId,
                typeFilter: props.typeFilter,
                month: props.month,
                week: props.week,
            }
        };

        DashboardApiResourceService.aggregateOutbreakByRegion(reqWeek).then(result => {
            setOutbreakData(result);
        });
    }, [props]);
    const exportToImage = () => {
        const chartElement = document.getElementById('chart-container-outbreak');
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
                link.download = t('chartOutbreak.png');
                link.click();
                document.body.removeChild(wrapper);
            });
        }
    };



    const exportToPDF = () => {
        const chartElement = document.getElementById('chart-container-outbreak');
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
                doc.save(t('chartOutbreak.pdf'));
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
                id="chart-container-outbreak"
                style={{ overflowX: "auto", width: "100%" }}
            >
                <div style={{ minWidth: 600,padding: "16px" }}>
                    <ResponsiveContainer width="100%" height={470} >
                        <BarChart
                            data={outbreakData}
                            layout="vertical"
                            margin={{ top: 0, right: 0, left: 0, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />

                            <XAxis
                                type="number"
                                label={{
                                    value: t("value"),
                                    position: "bottom",
                                    offset: -5,
                                }}
                            />

                            <YAxis
                                type="category"
                                dataKey="addressName"
                                width={130}   // Tăng độ rộng để không bị cắt
                                interval={0}  // Hiển thị tất cả tên
                            />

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

                            <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: 20 }} />

                            <Bar
                                dataKey="completed"
                                stackId="a"
                                fill="gray"
                                name={t("dashboardOutbreakIntervened")}
                            >
                                <LabelList dataKey="completed" position="middle" fill="white" />
                            </Bar>

                            <Bar
                                dataKey="inProgress"
                                stackId="a"
                                fill="orange"
                                name={t("dashboardOutbreakIntervening")}
                            >
                                <LabelList dataKey="inProgress" position="middle" fill="black" />
                            </Bar>

                            <Bar
                                dataKey="pending"
                                stackId="a"
                                fill="red"
                                name={t("dashboardOutbreakInterveneNeed")}
                            >
                                <LabelList dataKey="pending" position="middle" fill="white" />
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <ChartActions actions={topActions} />
        </>

    );
};

export default OutbreakByRegionChart;
