import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {UserLogDto} from "@api/my-shop/index.defs";
import { UserLogApiResourceService } from "@api/my-shop/UserLogApiResourceService";

class UserLogStore extends CommonListStore<UserLogDto > {
    getNamespaceLocale(): string {
        return "userLog";
    }

    // @ts-ignore
    apiService() {
        return UserLogApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 800
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    initFormValueWhenOpenModal(): any {
        return this.initForm;
    }
    initForm = {}
}

export default UserLogStore;
