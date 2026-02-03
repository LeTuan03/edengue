import { IRequestOptions } from "@api/index.defs";
import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { CommuneApiResourceService } from "@api/my-shop/CommuneApiResourceService";
import { CommuneDto } from "@api/my-shop/index.defs";

class WardStore extends CommonListStore<CommuneDto> {
    getNamespaceLocale(): string {
        return "ward"
    }

    // @ts-ignore
    apiService() {
        return CommuneApiResourceService
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 600
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: CommuneDto, isAddNew: boolean): Promise<any> {
        return input;
    }


}

export default WardStore;
