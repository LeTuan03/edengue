import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {UserSettingDto} from "@api/my-shop/index.defs";
import { UserSettingApiResourceService } from "@api/my-shop/UserSettingApiResourceService";

class UserSettingStore extends CommonListStore<UserSettingDto> {
    getNamespaceLocale(): string {
        return "user-setting";
    }

    // @ts-ignore
    apiService() {
        return UserSettingApiResourceService;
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

export default UserSettingStore;
