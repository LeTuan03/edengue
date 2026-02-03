import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {IRequestOptions, PackageDto} from "@api/index.defs";
import {PackageApiResourceService} from "@api/my-shop/PackageApiResourceService";
import {CountryDistrictApiResourceService} from "@api/my-shop/CountryDistrictApiResourceService";

class PackageStore extends CommonListStore<PackageDto> {
    getNamespaceLocale(): string {
        return "package"
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            PackageApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => PackageApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            PackageApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => PackageApiResourceService.update(params, options);

        return PackageApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 600
        };
    }

    getListColumnNameExcel(): string[] {
        return ['stt']
    }

}

export default PackageStore;
