import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {NormalCurveDto} from "@api/my-shop/index.defs";
import {NormalCurveApiSourceService} from "@api/my-shop/NormalCurveApiSourceService";

class NormalCurveStore extends CommonListStore<NormalCurveDto> {
    getNamespaceLocale(): string {
        return "normal-curve";
    }

    apiService() {
        return NormalCurveApiSourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: '900px'
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: NormalCurveDto, isAddNew: boolean): Promise<any> {
        return input;
    }
}

export default NormalCurveStore;
