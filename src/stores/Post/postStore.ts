import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {IRequestOptions, PostDto } from "@api/my-shop/index.defs";
import { PostApiResourceService } from "@api/my-shop/PostApiResourceService";

class PostStore extends CommonListStore<PostDto> {
    getNamespaceLocale(): string {
        return "post";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            PostApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => PostApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            PostApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => PostApiResourceService.update(params, options);
        return PostApiResourceService;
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
}

export default PostStore;
