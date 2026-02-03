import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {FeedbackDto, IRequestOptions, PostCategoryDto } from "@api/my-shop/index.defs";
import { FeedbackApiResourceService } from "@api/my-shop/FeedbackApiResourceService";

class FeedbackStore extends CommonListStore<FeedbackDto> {
    getNamespaceLocale(): string {
        return "feedback";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            FeedbackApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => FeedbackApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            FeedbackApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => FeedbackApiResourceService.update(params, options);
        return FeedbackApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: '90vw'
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    initFormValueWhenOpenModal(): any {
        return this.initForm;
    }
    initForm = {}
}

export default FeedbackStore;
