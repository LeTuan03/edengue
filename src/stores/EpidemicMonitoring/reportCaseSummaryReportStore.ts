import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {ReportCaseDetailTotalViewDto, ReportCaseSummaryDto} from "@api/my-shop/index.defs";
import { ReportCaseSummaryDetailApiResourceService } from "@api/my-shop/ReportCaseSummaryDetailApiResourceService";
import { CommonCrudApi } from "@ord-core/base/CommonCrudApi";

class ReportCaseSummaryReportStore extends CommonListStore<ReportCaseDetailTotalViewDto> {
    getNamespaceLocale(): string {
        return "report-case-summary";
    }

    apiService() {
        return {
          getPaged: ReportCaseSummaryDetailApiResourceService.getPaged,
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

    override async beforeSaveEntity(input: ReportCaseSummaryDto, isAddNew: boolean): Promise<any> {
        return input;
    }

}

export default ReportCaseSummaryReportStore;
