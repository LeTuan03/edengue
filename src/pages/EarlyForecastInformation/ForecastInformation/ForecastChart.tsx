import React, { useEffect, useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import { Table, TableColumnsType } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import {
    CommuneForecast,
    DistrictForecast,
    InformationMonthChartDto,
    InformationWeekChartDto,
    Prediction
} from "@api/my-shop/index.defs";
import { InformationOfCaseApiResourceService } from "@api/my-shop/InformationOfCaseApiResourceService";
import Utils from "@ord-core/utils/utils";
import DateUtil from "@ord-core/utils/date.util";
import dayjs from "dayjs";
import useUserValidation from "@ord-core/config/useUserValidation";
import { useStore } from "@ord-store/index";
import NumberUtil from "@ord-core/utils/number.util";
import { useTranslation } from "react-i18next";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import ChartActions from "./ChartActions";



interface ForecastChartData {
    month: string;
    normalCurve?: number;
    totalCases?: number;
    pred_cases?: number;
    pred_cases_95lb?: number;
    pred_cases_95ub?: number;
    pointOutbreak?: number;
}

interface ForecastChartProps {
    heightMap: number;
    provinceId?: string;
    // districtId?: string;
    communeId?: string;
    communeForecast: CommuneForecast[];
    // districtForecast: DistrictForecast[]
}

const ForecastChart: React.FC<ForecastChartProps> = (props: ForecastChartProps) => {
    const [dataMap, setData] = useState<ForecastChartData[]>([]);
    const { t } = useTranslation('chart');
    const { sessionStore } = useStore();
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: t('stt'),
            key: "stt",
            align: "center",
            width: 40,
            render: (v,r,index)=><>{index+1}</>
        },
        {
            title: t('forecastMonth'),
            dataIndex: "month",
            key: "month",
            align: "left",
        },
        {
            title: "2021-11",
            dataIndex: "nov21",
            key: "nov21",
            align: "center",
        },
        {
            title: "2021-12",
            dataIndex: "dec21",
            key: "dec21",
            align: "center",
        },
        {
            title: "2022-01",
            dataIndex: "jan22",
            key: "jan22",
            align: "center",
        },
        {
            title: "2022-02",
            dataIndex: "feb22",
            key: "feb22",
            align: "center",
        },
        {
            title: "2022-03",
            dataIndex: "mar22",
            key: "mar22",
            align: "center",
        },
        {
            title: "2022-04",
            dataIndex: "apr22",
            key: "apr22",
            align: "center",
        },
    ],undefined,true);

    const dataTable = [
        {
            key: "1",
            month: t('forecastGiaTriNguong'),
            nov21: 755.5,
            dec21: 999.0,
            jan22: 448.5,
            feb22: 255.0,
            mar22: 222.0,
            apr22: 186.5,
        },
        {
            key: "2",
            month: t('forecastXacSuatVuot'),
            nov21: "7%",
            dec21: "8%",
            jan22: "5%",
            feb22: "3%",
            mar22: "9%",
            apr22: "13%",
        },
        {
            key: "3",
            month: t('forecastCanDuoi'),
            nov21: "3%",
            dec21: "1%",
            jan22: "4%",
            feb22: "2%",
            mar22: "4%",
            apr22: "5%",
        },
        {
            key: "4",
            month: t('forecastCanTren'),
            nov21: "11%",
            dec21: "7%",
            jan22: "11%",
            feb22: "12%",
            mar22: "16%",
            apr22: "25%",
        },
    ];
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

        InformationOfCaseApiResourceService.getMonthChart(req).then((data) => {
            setData(transformMonthData(data));
        });

    }, [props.provinceId, props.communeId, props.communeForecast]);

    const transformMonthData = (data: InformationMonthChartDto[]): ForecastChartData[] => {
        let dataChart: ForecastChartData[] = [];
        const year = (new Date().getFullYear()) - 1;

        for (let i = 1; i <= 12; i++) {
            const months = data.filter((it: InformationMonthChartDto) => {
                return it?.month === i;
            })

            if (Utils.isNotNull(months) && months.length > 0) {
                dataChart.push({
                    month: DateUtil.formatDate(year + '-' + i),
                    normalCurve: months.find((it: InformationWeekChartDto) => {
                        return it?.year == year
                    })?.normalCurve,
                    totalCases: months.find((it: InformationMonthChartDto) => {
                        return it?.year == year
                    })?.total
                })
            }
        }

        if (props.communeForecast?.length > 0) {
            const dataPrediction = props.communeForecast[0].data;
            if (dataPrediction && dataPrediction?.length > 0) {
                dataPrediction.forEach((pre: Prediction) => {
                    const existsMonth = dataChart.find((item) => {
                        return item.month === dayjs(pre.pred_date || '').format('YYYY-MM')
                            && dayjs(pre.pred_date || '').format('YYYY') === year?.toString();
                    })

                    if (existsMonth) {
                        existsMonth.pred_cases = existsMonth.totalCases;
                        existsMonth.pred_cases_95lb = existsMonth.totalCases;
                        existsMonth.pred_cases_95ub = existsMonth.totalCases;
                    } else {
                        dataChart.push({
                            month: dayjs(pre.pred_date || '').format('YYYY-MM'),
                            pred_cases: pre.pred_case_mean,
                            pred_cases_95lb: pre.pred_case_95lb,
                            pred_cases_95ub: pre.pred_case_95ub,
                            normalCurve: pre?.hist_case_mean,
                            pointOutbreak: (pre.hist_case_mean || 0) + 2 * (pre.hist_case_std || 0)
                        })
                    }
                })
            }
        }

        return dataChart;
    };

    const exportToImage = () => {
        const chartElement = document.getElementById('chart-container-forecast');
        if (chartElement) {
            html2canvas(chartElement).then((canvas) => {
                const image = canvas.toDataURL('image/png');
                const link = document.createElement('a');
                link.href = image;
                link.download = t('chartForecast.png');
                link.click();
            });
        }
    };

    const exportToPDF = () => {
        const chartElement = document.getElementById('chart-container-forecast');
        if (chartElement) {
            html2canvas(chartElement, { scale: 2 }).then((canvas) => {
                const imgData = canvas.toDataURL('image/png');
                const doc = new jsPDF();
                doc.addImage(imgData, 'PNG', 10, 10, 180, 100);
                doc.save(t('chartForecast.pdf'));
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
            <div id="chart-container-forecast">
                <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
                    {t('forecastTitle')}
                </h3>
                <ResponsiveContainer width="100%" height={props.heightMap}>
                    <LineChart data={dataMap} margin={{ top: 0, right: 0, left: 0, bottom: 10 }}>
                        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.7} />
                        <XAxis dataKey="month" name={t('forecastDengue')} />
                        <YAxis tickFormatter={(number) => NumberUtil.formatNumber(number)} />
                        <Tooltip formatter={(value: any) => NumberUtil.formatNumber(value)} />
                        <Legend verticalAlign="top" />
                        <Line type="monotone" dataKey="normalCurve" stroke="#e09049" strokeWidth={3}
                            name={t('forecast75')} />
                        <Line type="monotone" dataKey="totalCases" stroke="#475C7A" strokeWidth={3}
                            name={t('forecastCase')} />
                        <Line type="monotone" dataKey="pred_cases" stroke="#475C7A" strokeDasharray="3 3" strokeWidth={3}
                            name={t('forecastMedium')} />
                        <Line type="monotone" dataKey="pred_cases_95ub" stroke="#7f8c8d" strokeWidth={3}
                            name={t('forecastOver')} />
                        <Line type="monotone" dataKey="pred_cases_95lb" stroke="#bdc3c7" strokeWidth={3}
                            name={t('forecastBelow')} />
                        <Line
                            type="monotone"
                            dataKey="pointOutbreak"
                            strokeWidth={2}
                            stroke="transparent"
                            dot={{ stroke: "red", strokeWidth: 2, fill: "white", r: 5 }} name={t('forecastPoint')}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
            <ChartActions actions={topActions} />
            <div>
                <h1 className={"text-center"}>{t('forecastTitle75')}</h1>
                <Table columns={columns} dataSource={dataTable} pagination={false} bordered />
            </div>
        </>
    )
};

export default ForecastChart;
