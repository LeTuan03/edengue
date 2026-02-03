import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { IRequestOptions, PostReportDto } from "@api/my-shop/index.defs";
import { PostReportApiResourceService } from "@api/my-shop/PostReportApiResourceService";

class PostReportStore extends CommonListStore<PostReportDto> {
    getNamespaceLocale(): string {
        return "post-report";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            PostReportApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => PostReportApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            PostReportApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => PostReportApiResourceService.update(params, options);
        return PostReportApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 1300
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    initFormValueWhenOpenModal(): any {
        return this.initForm;
    }
    initForm = {}
      triggerReload() {
        this.refreshDataState++;
    }

}

export default PostReportStore;
