import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {IRequestOptions, PostCategoryDto } from "@api/my-shop/index.defs";
import { PostCategoryApiResourceService } from "@api/my-shop/PostCategoryApiResourceService";

class PostCategoryStore extends CommonListStore<PostCategoryDto> {
    getNamespaceLocale(): string {
        return "post-category";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            PostCategoryApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => PostCategoryApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            PostCategoryApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => PostCategoryApiResourceService.update(params, options);
        return PostCategoryApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 800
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

export default PostCategoryStore;
