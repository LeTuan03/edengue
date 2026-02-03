import { VectorByMonthDashboardChartDto } from "@api/my-shop/index.defs";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useTranslation } from "react-i18next";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from "recharts";
import ChartActions from "./ChartActions";

interface InputProps {
    dataVectorCurrent?: VectorByMonthDashboardChartDto[];
}
const StackedBarChart = (props: InputProps) => {
    const { t } = useTranslation('chart');
    const exportToImage = () => {
        const chartElement = document.getElementById('chart-container-Stacked');
        if (chartElement) {
            const cloned = chartElement.cloneNode(true) as HTMLElement;

            const wrapper = document.createElement('div');
            wrapper.setAttribute('data-theme', 'light'); // ép theme sáng
            wrapper.style.position = 'absolute';
            wrapper.style.left = '-9999px'; // ẩn khỏi UI
            wrapper.appendChild(cloned);
            document.body.appendChild(wrapper);

            html2canvas(cloned, { backgroundColor: '#ffffff' }).then((canvas) => {
                const image = canvas.toDataURL('image/png');
                const link = document.createElement('a');
                link.href = image;
                link.download = t('chartStacked.png');
                link.click();
                document.body.removeChild(wrapper); // cleanup sau khi export
            });
        }
    };



    const exportToPDF = () => {
        const chartElement = document.getElementById('chart-container-Stacked');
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
                doc.save(t('chartStacked.pdf'));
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
                id="chart-container-Stacked"
                style={{ overflowX: 'auto', width: '100%' }}
            >
                <div style={{ minWidth: 600 }}>
                    <h3 style={{
                        textAlign: "center", width: "100%", marginBottom: "10px", fontSize: "20px",
                        fontWeight: "700",
                        color: "#002a52",
                    }}>
                        {t('dashboardStackedBar')}
                    </h3>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart
                            data={props.dataVectorCurrent}
                            margin={{ top: 20, right: 30, left: 30, bottom: 30 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                                dataKey="name"
                                label={{ value: t('attribute'), position: "bottom" }}
                            />
                            <YAxis
                                label={{
                                    value: t('value'),
                                    angle: -90,
                                    position: "outsideLeft",
                                    offset: 10,
                                    style: { textAnchor: 'middle' },
                                    dx: -50,
                                }}
                            />
                            <Tooltip
                                formatter={(value, name) => [value, t(name.toString())]}
                                contentStyle={isDarkMode ? {
                                    backgroundColor: '#333',
                                    borderColor: '#aaa',
                                    color: '#fff',
                                } : undefined}
                                labelStyle={isDarkMode ? { color: '#fff' } : undefined}
                                itemStyle={isDarkMode ? { color: '#fff' } : undefined}
                            />
                            <Legend
                                formatter={(value) => t(value)}
                                verticalAlign="bottom"
                                wrapperStyle={{ paddingTop: 20 }}
                            />
                            <Bar dataKey="larvae" stackId="a" fill="purple" />
                            <Bar
                                dataKey="mosquito"
                                stackId="a"
                                name={t('mosquito')}
                                fill={isDarkMode ? "#FACC15" : "#F59E0B"}
                                stroke={isDarkMode ? "#CA8A04" : "#B45309"}
                                strokeWidth={1}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <ChartActions actions={topActions} />
        </>
    );
};

export default StackedBarChart;
