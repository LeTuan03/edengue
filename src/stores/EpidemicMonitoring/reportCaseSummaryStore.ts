import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {DetailedCaseDto, IRequestOptions, ReportCaseSummaryDto} from "@api/my-shop/index.defs";
import { ReportCaseSummaryApiResourceService } from "@api/my-shop/ReportCaseSummaryApiResourceService";

class ReportCaseSummaryStore extends CommonListStore<ReportCaseSummaryDto> {
    getNamespaceLocale(): string {
        return "report-case-summary";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            ReportCaseSummaryApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportCaseSummaryApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            ReportCaseSummaryApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportCaseSummaryApiResourceService.update(params, options);
        return ReportCaseSummaryApiResourceService;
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

    initFormValueWhenOpenModal(): any {
        return this.initForm;
    }
    initForm = {}
}

export default ReportCaseSummaryStore;
