import { CasebyMonthDashboardChartDto } from "@api/my-shop/index.defs";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useTranslation } from "react-i18next";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import ChartActions from "./ChartActions";
import numberUtil from "@ord-core/utils/number.util";

interface InputProps {
    dataCaseMonth?: CasebyMonthDashboardChartDto[];
}

const ChartComponent = (props: InputProps) => {
    const { t } = useTranslation('chart');

    const exportToImage = () => {
        const chartElement = document.getElementById('chart-container-GrupedBarChart');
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
                link.download = t('chartGrupedBarChart.png');
                link.click();
                document.body.removeChild(wrapper); // dọn sau khi export
            });
        }
    };



    const exportToPDF = () => {
        const chartElement = document.getElementById('chart-container-GrupedBarChart');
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
                doc.save(t('chartGrupedBarChart.pdf'));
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
                id="chart-container-GrupedBarChart"
                style={{ overflowX: 'auto', width: '100%' }}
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
                        {t('dashboardGroupedBar')}
                    </h3>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart
                            data={props.dataCaseMonth}
                            margin={{ top: 20, right: 30, left: 30, bottom: 30 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                                dataKey="month"
                                label={{ value: t('month'), position: "insideBottom", offset: -5 }}
                            />
                            <YAxis
                                label={{
                                    value: t('dashboardGroupedBarCase'),
                                    angle: -90,
                                    position: "outsideLeft",
                                    offset: 10,
                                    dx: -50,
                                }}
                            />
                            <Tooltip
                                contentStyle={isDarkMode ? {
                                    backgroundColor: '#333',
                                    borderColor: '#aaa',
                                    color: '#fff',
                                } : undefined}
                                labelStyle={isDarkMode ? { color: '#fff' } : undefined}
                                itemStyle={isDarkMode ? { color: '#fff' } : undefined}
                            />
                            <Legend verticalAlign="bottom" wrapperStyle={{ paddingTop: 20 }} />
                            <Bar dataKey="dv1" fill="#4B0082" name="DENV-1" />
                            <Bar dataKey="dv2" fill="#4682B4" name="DENV-2" />
                            <Bar dataKey="dv3" fill="#3CB371" name="DENV-3" />
                            <Bar dataKey="dv4" fill="#FFD700" name="DENV-4" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <ChartActions actions={topActions} />
        </>
    );
};

export default ChartComponent;
