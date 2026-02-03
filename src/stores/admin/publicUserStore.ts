import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { UserDto } from "@api/my-shop/index.defs";
import { PublicUserApiResourceService } from "@api/my-shop/PublicUserApiResourceService";

class PublicUserStore extends CommonListStore<UserDto> {
    getNamespaceLocale(): string {
        return "user-list";
    }

    // @ts-ignore
    apiService() {
        return PublicUserApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 1000
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: UserDto, isAddNew: boolean): Promise<any> {
        return input;
    }

}

export default PublicUserStore;
