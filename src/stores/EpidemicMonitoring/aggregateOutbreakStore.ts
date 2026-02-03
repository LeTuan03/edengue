import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {DetailedCaseDto, IRequestOptions} from "@api/my-shop/index.defs";
import {AggregateOutbreakStoreApiResourceService} from "@api/my-shop/AggregateOutbreakStoreApiResourceService";

class DetailCaseStore extends CommonListStore<DetailedCaseDto> {
    getNamespaceLocale(): string {
        return "detail-case";
    }

    // @ts-ignore
    apiService() {
        return AggregateOutbreakStoreApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 1200
        };
    }

    getListColumnNameExcel(): string[] {
        return ['stt']
    }

    override async beforeSaveEntity(input: DetailedCaseDto, isAddNew: boolean): Promise<any> {
        return input;
    }
}

export default DetailCaseStore;
