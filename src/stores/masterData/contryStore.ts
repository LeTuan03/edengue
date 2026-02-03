import {CountryDto} from "@api/index.defs";
import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {CountryApiResourceService} from "@api/my-shop/CountryApiResourceService";

class CountryStore extends CommonListStore<CountryDto> {
    getNamespaceLocale(): string {
        return "country"
    }

    apiService() {
        return CountryApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 600
        };
    }

    getListColumnNameExcel(): string[] {
        return ['stt', 'ma', 'ten', 'phoneCode', 'currencyCode', 'status'];
    }

    override async beforeSaveEntity(input: CountryDto, isAddNew: boolean): Promise<any> {
        if (!input.imageUrl) {
            input.imageUrl = ""
        }
        return input;
    }
}

export default CountryStore;
