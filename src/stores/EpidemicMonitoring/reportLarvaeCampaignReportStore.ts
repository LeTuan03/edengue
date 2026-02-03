import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { ReportLarvaeCampaignDetailDto } from "@api/my-shop/index.defs";
import { CommonCrudApi } from "@ord-core/base/CommonCrudApi";
import { ReportLarvaeCampaignDetailApiResourceService } from "@api/my-shop/ReportLarvaeCampaignDetailApiResourceService";

class ReportLarvaeCampaignReportStore extends CommonListStore<ReportLarvaeCampaignDetailDto> {
    getNamespaceLocale(): string {
        return "report-larvae-vector";
    }

    apiService() {
        return {
            getPaged: ReportLarvaeCampaignDetailApiResourceService.getPaged,
        } as CommonCrudApi<ReportLarvaeCampaignDetailDto>;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: '90vw'
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: ReportLarvaeCampaignDetailDto, isAddNew: boolean): Promise<any> {
        return input;
    }

}

export default ReportLarvaeCampaignReportStore;
