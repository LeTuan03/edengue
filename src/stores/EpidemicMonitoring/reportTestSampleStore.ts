import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { IRequestOptions, ReportTestSampleDto } from "@api/my-shop/index.defs";
import { ReportTestSampleApiResourceService } from "@api/my-shop/ReportTestSampleApiResourceService";

class ReportTestSampleStore extends CommonListStore<ReportTestSampleDto> {
    getNamespaceLocale(): string {
        return "test-sample";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            ReportTestSampleApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportTestSampleApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            ReportTestSampleApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ReportTestSampleApiResourceService.update(params, options);
        return ReportTestSampleApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: '90vw'
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: ReportTestSampleDto, isAddNew: boolean): Promise<any> {
        return input;
    }

    initFormValueWhenOpenModal(): any {
        return this.initForm;
    }
    initForm = {}
}

export default ReportTestSampleStore;
