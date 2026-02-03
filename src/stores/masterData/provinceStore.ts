import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { IRequestOptions, ProvinceDto } from "@api/my-shop/index.defs";
import { ProvinceApiResourceService } from "@api/my-shop/ProvinceApiResourceService";

class ProvinceStore extends CommonListStore<ProvinceDto> {
    getNamespaceLocale(): string {
        return "province"
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            ProvinceApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ProvinceApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            ProvinceApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ProvinceApiResourceService.update(params, options);
        return ProvinceApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 600
        };
    }

    getListColumnNameExcel(): string[] {
        return ['stt']
    }

    override async beforeSaveEntity(input: ProvinceDto, isAddNew: boolean): Promise<any> {
        return input;
    }
}

export default ProvinceStore;
