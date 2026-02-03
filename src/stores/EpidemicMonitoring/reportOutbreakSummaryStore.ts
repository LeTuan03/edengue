import { CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import { IRequestOptions, ReportOutbreakSummaryDto} from "@api/my-shop/index.defs";
import { ReportOutbreakSummaryApiResourceService } from "@api/my-shop/ReportOutbreakSummaryApiResourceService";

class ReportOutbreakSummaryStore extends CommonListStore<ReportOutbreakSummaryDto> {
    getNamespaceLocale(): string {
        return "aggregate-outbreak";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            ReportOutbreakSummaryApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportOutbreakSummaryApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            ReportOutbreakSummaryApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportOutbreakSummaryApiResourceService.update(params, options);
        return ReportOutbreakSummaryApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: '90vw'
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: ReportOutbreakSummaryDto, isAddNew: boolean): Promise<any> {
        return input;
    }

    initFormValueWhenOpenModal(): any {
        return this.initForm;
    }
    initForm = {}
}

export default ReportOutbreakSummaryStore;
