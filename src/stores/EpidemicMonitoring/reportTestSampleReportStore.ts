import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { ReportTestSampleDetailTotalViewDto } from "@api/my-shop/index.defs";
import { CommonCrudApi } from "@ord-core/base/CommonCrudApi";
import { ReportTestSampleDetailApiResourceService } from "@api/my-shop/ReportTestSampleDetailApiResourceService";

class ReportTestSampleReportStore extends CommonListStore<ReportTestSampleDetailTotalViewDto> {
    getNamespaceLocale(): string {
        return "test-sample";
    }

    apiService() {
        return {
            getPaged: ReportTestSampleDetailApiResourceService.getPaged,
        } as CommonCrudApi<ReportTestSampleDetailTotalViewDto>;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: '90vw'
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: ReportTestSampleDetailTotalViewDto, isAddNew: boolean): Promise<any> {
        return input;
    }

}

export default ReportTestSampleReportStore;
