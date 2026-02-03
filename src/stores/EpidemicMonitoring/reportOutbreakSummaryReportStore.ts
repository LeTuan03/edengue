import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { ReportCaseDetailTotalViewDto, ReportCaseSummaryDto } from "@api/my-shop/index.defs";
import { ReportCaseSummaryDetailApiResourceService } from "@api/my-shop/ReportCaseSummaryDetailApiResourceService";
import { CommonCrudApi } from "@ord-core/base/CommonCrudApi";
import { ReportOutbreakSummaryDetailApiResourceService } from "@api/my-shop/ReportOutbreakSummaryDetailApiResourceService";

class ReportOutbreakSummaryReportStore extends CommonListStore<ReportCaseDetailTotalViewDto> {
    getNamespaceLocale(): string {
        return "aggregate-outbreak";
    }

    apiService() {
        return {
            getPaged: ReportOutbreakSummaryDetailApiResourceService.getPaged,
        } as CommonCrudApi<ReportCaseDetailTotalViewDto>;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: '90vw'
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: ReportCaseDetailTotalViewDto, isAddNew: boolean): Promise<any> {
        return input;
    }

}

export default ReportOutbreakSummaryReportStore;
