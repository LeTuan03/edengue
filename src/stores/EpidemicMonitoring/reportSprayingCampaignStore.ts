import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {IRequestOptions, ReportSprayingCampaignDto} from "@api/my-shop/index.defs";
import { ReportSprayingCampaignApiResourceService } from "@api/my-shop/ReportSprayingCampaignApiResourceService";

class ReportSprayingCampaignStore extends CommonListStore<ReportSprayingCampaignDto> {
    getNamespaceLocale(): string {
        return "spraying-campaign";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            ReportSprayingCampaignApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportSprayingCampaignApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            ReportSprayingCampaignApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportSprayingCampaignApiResourceService.update(params, options);
        return ReportSprayingCampaignApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: '90vw'
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: ReportSprayingCampaignDto, isAddNew: boolean): Promise<any> {
        return input;
    }

    initFormValueWhenOpenModal(): any {
        return this.initForm;
    }
    initForm = {}
}

export default ReportSprayingCampaignStore;
