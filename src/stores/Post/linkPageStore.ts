import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {LinkPageDto} from "@api/my-shop/index.defs";
import {LinkPageApiResourceService} from "@api/my-shop/LinkPageApiResourceService";

class LinkPageStore extends CommonListStore<LinkPageDto> {
    getNamespaceLocale(): string {
        return "link-page";
    }

    // @ts-ignore
    apiService() {
        return LinkPageApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 1200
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

export default LinkPageStore;
