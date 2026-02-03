import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {IRequestOptions, ReportVectorSummaryDto} from "@api/my-shop/index.defs";
import { ReportVectorSummaryApiResourceService } from "@api/my-shop/ReportVectorSummaryApiResourceService";

class ReportVectorSummaryStore extends CommonListStore<ReportVectorSummaryDto> {
    getNamespaceLocale(): string {
        return "aggregate-infection-vector";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            ReportVectorSummaryApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportVectorSummaryApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            ReportVectorSummaryApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportVectorSummaryApiResourceService.update(params, options);
        return ReportVectorSummaryApiResourceService;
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

    initFormValueWhenOpenModal(): any {
        return this.initForm;
    }
    initForm = {}
}

export default ReportVectorSummaryStore;
