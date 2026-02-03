import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { ReportSprayingCampaignDetailDto } from "@api/my-shop/index.defs";
import { CommonCrudApi } from "@ord-core/base/CommonCrudApi";
import { ReportSprayingCampaignDetailApiResourceService } from "@api/my-shop/ReportSprayingCampaignDetailApiResourceService";

class ReportSprayingCampaignReportStore extends CommonListStore<ReportSprayingCampaignDetailDto> {
    getNamespaceLocale(): string {
        return "spraying-campaign";
    }

    apiService() {
        return {
            getPaged: ReportSprayingCampaignDetailApiResourceService.getPaged,
        } as CommonCrudApi<ReportSprayingCampaignDetailDto>;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: '90vw'
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: ReportSprayingCampaignDetailDto, isAddNew: boolean): Promise<any> {
        return input;
    }

}

export default ReportSprayingCampaignReportStore;
