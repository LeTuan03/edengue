import {
    ComparisonRevenueMonthDto,
    RevenueComparisonDto, RevenueDataByChannelDto, RevenueDataByDetailChanelDto,
    RevenueDataInMonthDto,
    SaleInvoiceComparisonDto
} from "@api/my-shop/index.defs";
import {action, makeObservable, observable} from "mobx";
import UiUtils from "@ord-core/utils/ui.utils";
import {DashboardApiResourceService} from "@api/my-shop/DashboardApiResourceService";

class DashboardStored {
    constructor() {
        makeObservable(this, {
            saleInvoiceData: observable,
            revenueData: observable,
            revenueMonthData: observable,
            revenueInMonth: observable,
            getSaleInvoiceByDays: action,
            getRevenueByDays: action,
            getRevenueByMonths: action,
            getDataRevenueInMonth: action
        });
    }
    saleInvoiceData: SaleInvoiceComparisonDto | undefined;
    revenueData: RevenueComparisonDto | undefined;
    revenueInMonth: RevenueDataInMonthDto | undefined;

    revenueMonthData: ComparisonRevenueMonthDto | undefined;


    async getSaleInvoiceByDays() {
        UiUtils.setBusy();
        try {
            const response = await DashboardApiResourceService.getSaleInvoiceByDays();
            this.saleInvoiceData = response.data
        } catch (error) {

        } finally {
            UiUtils.clearBusy();
        }
    }

    async getRevenueByDays() {
        UiUtils.setBusy();
        try {
            const response = await DashboardApiResourceService.getRevenueByDays();
            this.revenueData = response.data
        } catch (error) {

        } finally {
            UiUtils.clearBusy();
        }
    }

    async getRevenueByMonths() {
        UiUtils.setBusy();
        try {
            const response = await DashboardApiResourceService.getRevenueByMonths();
            this.revenueMonthData = response.data
        } catch (error) {

        } finally {
            UiUtils.clearBusy();
        }
    }

    async getDataRevenueInMonth() {
        UiUtils.setBusy();
        try {
            const response = await DashboardApiResourceService.getDataRevenueInMonth();
            this.revenueInMonth = response.data
        } catch (error) {

        } finally {
            UiUtils.clearBusy();
        }
    }

}
export default DashboardStored;
