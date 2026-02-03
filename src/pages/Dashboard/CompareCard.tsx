import { VectorByMonthDashboardChartDto } from "@api/my-shop/index.defs";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useTranslation } from "react-i18next";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import ChartActions from "./ChartActions";

interface InputProps {
  dataVectorCurrent?: VectorByMonthDashboardChartDto[];
}

const CustomBarChart = (props: InputProps) => {
  const { t } = useTranslation("chart");

  const exportToImage = () => {
    const chartElement = document.getElementById("chart-container-CompareCard");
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
        link.download = t("chartCompareCard.png");
        link.click();
        document.body.removeChild(wrapper);
      });
    }
  };

  const exportToPDF = () => {
    const chartElement = document.getElementById("chart-container-CompareCard");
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
          doc.save(t("chartCompareCard.pdf"));
          document.body.removeChild(wrapper);
        }
      );
    }
  };

  const topActions = [
    { title: t("Export as Image"), onClick: exportToImage },
    { title: t("Export as PDF"), onClick: exportToPDF },
  ];

  const isDarkMode =
    document.documentElement.getAttribute("data-theme") === "dark";

  return (
    <>
      <div
        id="chart-container-CompareCard"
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
            {t("dashboardCompare")}
          </h3>

          <ResponsiveContainer width="100%" height={400}>
            <BarChart
              data={props.dataVectorCurrent}
              barSize={50}
              margin={{ top: 20, right: 30, left: 20, bottom: 30 }}
            >
              <XAxis
                dataKey="name"
                label={{ value: t("attribute"), position: "bottom" }}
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
                formatter={(value, name) => [value, t(name.toString())]}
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
                formatter={(value) => t(value)}
                verticalAlign="bottom"
                wrapperStyle={{ paddingTop: 20 }}
              />
              <Bar dataKey="larvae" fill="#69b3a2" name={t("larvae")} />
              <Bar dataKey="mosquito" fill="#e78a6c" name={t("mosquito")} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <ChartActions actions={topActions} />
    </>
  );
};

export default CustomBarChart;
