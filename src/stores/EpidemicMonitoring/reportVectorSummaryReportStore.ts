import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import {ReportVectorDetailDto, ReportVectorSummaryDto} from "@api/my-shop/index.defs";
import { CommonCrudApi } from "@ord-core/base/CommonCrudApi";
import { ReportVectorSummaryDetailApiResourceService } from "@api/my-shop/ReportVectorSummaryDetailApiResourceService";

class ReportVectorSummaryReportStore extends CommonListStore<ReportVectorDetailDto> {
    getNamespaceLocale(): string {
        return "aggregate-infection-vector";
    }

    apiService() {
        return {
            getPaged: ReportVectorSummaryDetailApiResourceService.getPaged,
        } as CommonCrudApi<ReportVectorDetailDto>;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: '90vw'
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: ReportVectorSummaryDto, isAddNew: boolean): Promise<any> {
        return input;
    }

}

export default ReportVectorSummaryReportStore;
