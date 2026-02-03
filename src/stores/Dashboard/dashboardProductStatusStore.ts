import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {CommonCrudApi} from "@ord-core/base/CommonCrudApi";
import {
    DataWarningProductStatusDto,
    WarningExpiryProductDto
} from "@api/my-shop/index.defs";
import {DashboardApiResourceService} from "@api/my-shop/DashboardApiResourceService";
import {action, makeObservable, observable} from "mobx";
import UiUtils from "@ord-core/utils/ui.utils";
import {CustomerReportApiResourceService} from "@api/my-shop/CustomerReportApiResourceService";

class DashboardProductStatusStore extends CommonListStore<DataWarningProductStatusDto>{
    getNamespaceLocale(): string {
        return "dashboard"
    }
    warningData: WarningExpiryProductDto | undefined;
    constructor() {
        super();
        makeObservable(this, {
            warningData: observable,
            getCountStatusProduct: action
        });
    }
    apiService() {
        return {
            getPaged: DashboardApiResourceService.getListStatusProductInInventory,
            exportPagedResult: DashboardApiResourceService.exportListStatusProductInInventory
        } as CommonCrudApi<DataWarningProductStatusDto>;
    }

    async getCountStatusProduct() {
        UiUtils.setBusy();
        try {
            const response = await DashboardApiResourceService.getWarningExpiryProduct();
            this.warningData = response.data;
        } catch {

        } finally {
            UiUtils.clearBusy();
        }
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 800
        };
    }
    protected getOtherFields(): string[] {
        return []
    }

    getListColumnNameExcel(): string[] {
        return []
    }
}

export default DashboardProductStatusStore;
