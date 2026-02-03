import { DistrictDto } from "@api/index.defs";
import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { CountryDistrictApiResourceService } from "@api/my-shop/CountryDistrictApiResourceService";
import { CountryStateApiResourceService } from "@api/my-shop/CountryStateApiResourceService";
import { IRequestOptions } from "@api/my-shop/index.defs";
import { DistrictApiResourceService } from "@api/my-shop/DistrictApiResourceService";

class DistrictStore extends CommonListStore<DistrictDto> {
    getNamespaceLocale(): string {
        return "district"
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            DistrictApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => DistrictApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            DistrictApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => DistrictApiResourceService.update(params, options);

        return DistrictApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 600
        };
    }

    getListColumnNameExcel(): string[] {
        return ['stt']
    }

    override async beforeSaveEntity(input: DistrictDto, isAddNew: boolean): Promise<any> {
        return input;
    }
}

export default DistrictStore;
