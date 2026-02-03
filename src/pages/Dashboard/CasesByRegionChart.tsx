import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  LabelList,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  CaseDashboardChartDto,
  TypeFilterDashboardEnum,
  TypeReportEnum,
} from "@api/my-shop/index.defs";
import { DashboardApiResourceService } from "@api/my-shop/DashboardApiResourceService";
import DateUtil from "@ord-core/utils/date.util";
import NumberUtil from "@ord-core/utils/number.util";
import { useStore } from "@ord-store/index";
import useUserValidation from "@ord-core/config/useUserValidation";
import { useTranslation } from "react-i18next";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import ChartActions from "./ChartActions";

interface CustomBarChartProps {
  data: CaseDashboardChartDto[];
  title: string;
}

/** Label bên trong cột: bỏ qua khi value === 0 */
const InsideSkipZeroLabel: React.FC<any> = (props) => {
  const { value, x, y, width, height } = props;
  if (value == null || Number(value) === 0) return null;

  const cx = x + width / 2;
  const cy = y + height / 2;

  return (
    <text
      x={cx}
      y={cy}
      textAnchor="middle"
      dominantBaseline="middle"
      fontSize={12}
      fill="black"
    >
      {NumberUtil?.formatNumber ? NumberUtil.formatNumber(value) : value}
    </text>
  );
};

const CustomBarChart: React.FC<CustomBarChartProps> = ({ data, title }) => {
  const { t } = useTranslation("chart");
  const isDarkMode =
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("data-theme") === "dark";

  return (
    <div style={{ textAlign: "center", marginBottom: 20 }}>
      <h3
        style={{
          textAlign: "center",
          marginBottom: 10,
          fontSize: "20px",
          fontWeight: 700,
          color: "#002a52",
        }}
      >
        {title}
      </h3>

      <div style={{ overflowX: "auto", overflowY: "auto", width: "100%" }}>
        <div style={{ minWidth: 600 }}>
          <ResponsiveContainer width="100%" height={367}>
            <BarChart
              data={data}
              margin={{ top: 0, right: 0, left: 25, bottom: 45 }}
            >
              <XAxis
                dataKey="addressName"
                angle={-45}
                textAnchor="end"
                interval={0}
                height={40}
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
              <CartesianGrid strokeOpacity={0.7} />
              <Legend verticalAlign="top" />

              <Bar
                dataKey="totalWarningCase"
                stackId="a"
                fill="#1E90FF"
                name={t("warningCases")}
              >
                <LabelList dataKey="totalWarningCase" content={<InsideSkipZeroLabel />} />
              </Bar>

              <Bar
                dataKey="totalDengueCase"
                stackId="a"
                fill="#FFA500"
                name={t("severeCases")}
              >
                <LabelList dataKey="totalDengueCase" content={<InsideSkipZeroLabel />} />
              </Bar>

              <Bar
                dataKey="totalDeath"
                stackId="a"
                fill="#D70000"
                name={t("deathCases")}
              >
                <LabelList dataKey="totalDeath" content={<InsideSkipZeroLabel />} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

interface CasesByRegionChartProps {
  typeReport: TypeReportEnum;
  provinceId?: string;
  // districtId?: string;
  communeId?: string;
  typeFilter: TypeFilterDashboardEnum;
  month?: number;
  week?: number;
}

const CasesByRegionChart: React.FC<CasesByRegionChartProps> = (props) => {
  const [data, setData] = useState<CaseDashboardChartDto[]>([]);
  const { sessionStore } = useStore();
  const { t } = useTranslation("chart");

  useEffect(() => {
    if (!useUserValidation(props.provinceId, sessionStore?.appSession?.user))
      return;

    if (
      props.typeFilter === TypeFilterDashboardEnum.SELECT_MONTH &&
      props.month == null
    )
      return;
    if (
      props.typeFilter === TypeFilterDashboardEnum.SELECT_WEEK &&
      props.week == null
    )
      return;

    const req: any = {
      provinceId: props.provinceId,
      // districtId: props.districtId,
      communeId: props.communeId,
      typeFilter: props.typeFilter,
      month: props.month,
      week: props.week,
    };

    if (props.typeReport === TypeReportEnum.WEEK) {
      if (
        props.typeFilter === TypeFilterDashboardEnum.ONE_MONTH ||
        props.typeFilter === TypeFilterDashboardEnum.SELECT_MONTH ||
        props.typeFilter === TypeFilterDashboardEnum.FROM_BEGIN_YEAR
      ) {
        req.typeFilter = TypeFilterDashboardEnum.ONE_WEEK;
      }
    } else {
      if (
        props.typeFilter === TypeFilterDashboardEnum.ONE_WEEK ||
        props.typeFilter === TypeFilterDashboardEnum.TWO_WEEK ||
        props.typeFilter === TypeFilterDashboardEnum.SELECT_WEEK ||
        props.typeFilter === TypeFilterDashboardEnum.FROM_BEGIN_YEAR
      ) {
        req.typeFilter = TypeFilterDashboardEnum.ONE_MONTH;
      }
    }

    DashboardApiResourceService.aggregateCasesByRegion({ body: req }).then(
      (result) => {
        setData(result);
      }
    );
  }, [
    props.provinceId,
    // props.districtId,
    props.communeId,
    props.typeFilter,
    props.month,
    props.week,
    props.typeReport,
    sessionStore?.appSession?.user,
  ]);

  const containerId =
    props.typeReport === TypeReportEnum.WEEK
      ? "chart-container-week"
      : "chart-container-month";

  const exportToImage = () => {
    const el = document.getElementById(containerId);
    if (!el) return;
    const cloned = el.cloneNode(true) as HTMLElement;
    const wrapper = document.createElement("div");
    wrapper.setAttribute("data-theme", "light");
    wrapper.style.position = "absolute";
    wrapper.style.left = "-9999px";
    wrapper.appendChild(cloned);
    document.body.appendChild(wrapper);

    html2canvas(cloned, { backgroundColor: "#ffffff" }).then((canvas) => {
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download =
        props.typeReport === TypeReportEnum.WEEK
          ? t("chartRegionWeek.png")
          : t("chartRegionMonth.png");
      link.click();
      document.body.removeChild(wrapper);
    });
  };

  const exportToPDF = () => {
    const el = document.getElementById(containerId);
    if (!el) return;
    const cloned = el.cloneNode(true) as HTMLElement;
    const wrapper = document.createElement("div");
    wrapper.setAttribute("data-theme", "light");
    wrapper.style.position = "absolute";
    wrapper.style.left = "-9999px";
    wrapper.appendChild(cloned);
    document.body.appendChild(wrapper);

    html2canvas(cloned, { scale: 2, backgroundColor: "#ffffff" }).then(
      (canvas) => {
        const doc = new jsPDF();
        doc.addImage(canvas.toDataURL("image/png"), "PNG", 10, 10, 180, 100);
        doc.save(
          props.typeReport === TypeReportEnum.WEEK
            ? t("chartRegionWeek.pdf")
            : t("chartRegionMonth.pdf")
        );
        document.body.removeChild(wrapper);
      }
    );
  };

  const topActions = [
    { title: t("Export as Image"), onClick: exportToImage },
    { title: t("Export as PDF"), onClick: exportToPDF },
  ];

  return (
    <>
      <div
        id={containerId}
        style={{
          overflowX: "auto",
          overflowY: "auto",
          width: "100%",
          minHeight: 440,
        }}
      >
        <CustomBarChart
          title={`${t("dashboardCaseByRegion")} ${props.typeReport === TypeReportEnum.WEEK
              ? `${t("week").toLowerCase()} ${props.typeFilter ===
                TypeFilterDashboardEnum.SELECT_WEEK && props.week != null
                ? props.week
                : DateUtil.getWeekNumber(new Date())
              }`
              : `${t("month").toLowerCase()} ${props.typeFilter ===
                TypeFilterDashboardEnum.SELECT_MONTH && props.month != null
                ? props.month
                : DateUtil.getCurrentMonth()
              }`
            }`}
          data={data}
        />
      </div>
      <ChartActions actions={topActions} />
    </>
  );
};

export default CasesByRegionChart;
