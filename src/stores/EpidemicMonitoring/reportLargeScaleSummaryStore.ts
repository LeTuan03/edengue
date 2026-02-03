import { CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import { IRequestOptions, ReportLargeScaleSummaryDto } from "@api/my-shop/index.defs";
import { ReportLargeScaleSummaryApiResourceService } from "@api/my-shop/ReportLargeScaleSummaryApiResourceService";

class ReportLargeScaleSummaryStore extends CommonListStore<ReportLargeScaleSummaryDto> {
    getNamespaceLocale(): string {
        return "report-large-scale-outbreak";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            ReportLargeScaleSummaryApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportLargeScaleSummaryApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            ReportLargeScaleSummaryApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportLargeScaleSummaryApiResourceService.update(params, options);
        return ReportLargeScaleSummaryApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: '90vw'
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: ReportLargeScaleSummaryDto, isAddNew: boolean): Promise<any> {
        return input;
    }
    
    initFormValueWhenOpenModal(): any {
        return this.initForm;
    }
    initForm = {}
}

export default ReportLargeScaleSummaryStore;
