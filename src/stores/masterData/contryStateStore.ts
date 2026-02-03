import {CountryStateDto} from "@api/index.defs";
import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {CountryStateApiResourceService} from "@api/my-shop/CountryStateApiResourceService";
import {IRequestOptions} from "@api/my-shop/index.defs";

class CountryStateStore extends CommonListStore<CountryStateDto> {
    getNamespaceLocale(): string {
        return "country-state"
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            CountryStateApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => CountryStateApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            CountryStateApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => CountryStateApiResourceService.update(params, options);

        return CountryStateApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 600
        };
    }

    getListColumnNameExcel(): string[] {
        return ['stt']
    }

    override async beforeSaveEntity(input: CountryStateDto, isAddNew: boolean): Promise<any> {
        return input;
    }
}

export default CountryStateStore;
