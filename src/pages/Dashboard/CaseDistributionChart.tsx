import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { InformationCardDashboardDto } from "@api/my-shop/index.defs";
import NumberUtil from "@ord-core/utils/number.util";
import { useTranslation } from "react-i18next";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import ChartActions from "./ChartActions";

interface CaseTypeData {
  name: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: CaseTypeData[];
  title: string;
  total: number;
}

const CustomTooltip = ({ active, payload, coordinate }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="p-2 bg-white shadow-md rounded border border-gray-300"
        style={{
          position: "absolute",
          left: (coordinate?.x ?? 0) - 100,
          top: coordinate?.y,
          transform: "translateX(-20%)",
          zIndex: 1000,
        }}
      >
        <p className="text-huge" style={{ width: 120 }}>
          {payload[0].name}:{" "}
          <span className="font-semibold">
            {NumberUtil.formatNumber(payload[0].value)}
          </span>
        </p>
      </div>
    );
  }
  return null;
};

const DonutChart: React.FC<DonutChartProps> = ({ data, title, total }) => {
  const { t } = useTranslation("chart");

  return (
    <PieChart width={350} height={435}>
      <Pie
        data={data}
        nameKey="name"
        dataKey="value"
        cx="50%"
        cy="50%"
        innerRadius={90}
        outerRadius={120}
        paddingAngle={3}

        startAngle={90}
        endAngle={-270}

        label={({ percent }) => `${(percent * 100).toFixed(1)}%`}
        isAnimationActive={false}
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={entry.color} />
        ))}
      </Pie>

      <Legend
        verticalAlign="bottom"
        align="center"
        payload={data.map(d => ({
          id: d.name,
          type: "square",
          value: d.name,
          color: d.color,
        }))}
      />

      <Tooltip content={<CustomTooltip />} />

      <text
        x="50%"
        y="45%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={18}
        fontWeight="bold"
      >
        {t("dashboardCaseDistributionTotal")}:
        <tspan x="50%" dy="20">
          {NumberUtil.formatNumber(total)} {t("dashboardCaseDistributionCase")}
        </tspan>
      </text>
      <text x="50%" y="10%" textAnchor="middle" fontSize={16} fontWeight="bold">
        {title}
      </text>
    </PieChart>
  );
};


interface CaseDistributionChartProps {
  data: InformationCardDashboardDto;
}

const CaseDistributionChart: React.FC<CaseDistributionChartProps> = ({
  data,
}) => {
  const [dataAge, setDataAge] = useState<CaseTypeData[]>([]);
  const [dataCaseType, setDataCaseType] = useState<CaseTypeData[]>([]);
  const { t } = useTranslation("chart");

  useEffect(() => {
    setDataAge([
      {
        name: t("dashboardCaseDistributionCasesUnder15Total"),
        value: data.casesUnder15Total || 0,
        color: "#bdc3c7",
      },
      {
        name: t("dashboardCaseDistributionCases15Total"),
        value: (data.casesTotal || 0) - (data.casesUnder15Total || 0),
        color: "#0099CC",
      },
    ]);

    setDataCaseType([
      {
        name: t("warningCases"),
        value: data.casesWarningTotal || 0,
        color: "#0288d1",
      },
      {
        name: t("severeCases"),
        value: data.severeCasesWeek || 0,
        color: "#ff9800",
      },
      {
        name: t("deathCases"),
        value: data.deathsWeek || 0,
        color: "#d32f2f",
      },
    ]);
  }, [data, t]);

  const exportToImage = () => {
    const el = document.getElementById("chart-container-caseDistri");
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
      link.download = t("chartCaseDist.png");
      link.click();
      document.body.removeChild(wrapper);
    });
  };

  const exportToPDF = () => {
    const el = document.getElementById("chart-container-caseDistri");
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
        doc.save(t("chartCaseDist.pdf"));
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
        id="chart-container-caseDistri"
        style={{
          overflowX: "auto",
          overflowY: "auto",
          width: "100%",
          maxHeight: 500,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 10,
            width: "100%",
          }}
        >
          {/* <DonutChart
            data={dataAge}
            title={t("dashboardCaseDistributionCaseTotal")}
            total={data.casesTotal || 0}
          /> */}
          <DonutChart
            data={dataCaseType}
            title={t("dashboardCaseDistributionCaseWeek")}
            total={data.casesWeek || 0}
          />
        </div>
      </div>
      <ChartActions actions={topActions} />
    </>
  );
};

export default CaseDistributionChart;
