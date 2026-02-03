import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {IRequestOptions, ReportLarvaeEradicationCampaignDto} from "@api/my-shop/index.defs";
import { ReportLarvaeCampaignApiResourceService } from "@api/my-shop/ReportLarvaeCampaignApiResourceService";

class ReportLarvaeCampaignStore extends CommonListStore<ReportLarvaeEradicationCampaignDto> {
    getNamespaceLocale(): string {
        return "report-larvae-vector";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            ReportLarvaeCampaignApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportLarvaeCampaignApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            ReportLarvaeCampaignApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportLarvaeCampaignApiResourceService.update(params, options);
        return ReportLarvaeCampaignApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: '90vw'
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: ReportLarvaeEradicationCampaignDto, isAddNew: boolean): Promise<any> {
        return input;
    }

    initFormValueWhenOpenModal(): any {
        return this.initForm;
    }
    initForm = {}
}

export default ReportLarvaeCampaignStore;
