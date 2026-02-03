import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {ProvinceDto} from "@api/my-shop/index.defs";
import {SystemDictionaryApiResourceService} from "@api/my-shop/SystemDictionaryApiResourceService";

class SystemDictionaryStore extends CommonListStore<ProvinceDto> {
    getNamespaceLocale(): string {
        return "system-dictionary";
    }

    apiService() {
        return SystemDictionaryApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 768
        };
    }

    getListColumnNameExcel(): string[] {
        return ['stt']
    }

    override async beforeSaveEntity(input: ProvinceDto, isAddNew: boolean): Promise<any> {
        return input;
    }
}

export default SystemDictionaryStore;
