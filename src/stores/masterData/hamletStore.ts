import {IRequestOptions} from "@api/index.defs";
import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import { HamletDto } from "@api/my-shop/index.defs";
import { HamletApiResourceService } from "@api/my-shop/HamletApiResourceService";

class HamletStore extends CommonListStore<HamletDto> {
    getNamespaceLocale(): string {
        return "hamlet"
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            HamletApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => HamletApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            HamletApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => HamletApiResourceService.update(params, options);

        return HamletApiResourceService
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 768
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: HamletDto, isAddNew: boolean): Promise<any> {
        return input;
    }
}

export default HamletStore;
