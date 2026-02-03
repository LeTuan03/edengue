import DashboardStore from "@ord-store/Dashboard/dashboardStore";
import DashboardProductStatusStore from "@ord-store/Dashboard/dashboardProductStatusStore";

export const dashboardStorePart = {
    dashboard: new DashboardStore(),
    dashboardProductStatusStore: new DashboardProductStatusStore()
}
