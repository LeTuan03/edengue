// import {IRequestOptions, UserDto} from "@api/index.defs";
import {UserService} from "@api/UserService";
import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {CommonCrudApi} from "@ord-core/base/CommonCrudApi";
import {UserApiResourceService} from "@api/my-shop/UserApiResourceService";
import { IRequestOptions, UserDto } from "@api/my-shop/index.defs";

class UserListStore extends CommonListStore<UserDto> {
    getNamespaceLocale(): string {
        return "user-list"
    }

    apiService() {
        return {
            getPaged: UserApiResourceService.getPaged,
            exportPagedResult: UserApiResourceService.exportPagedResult,
            createOrUpdate: (params, options: IRequestOptions) => {
                if (this.createOrUpdateModal.mode === 'addNew') {
                    return UserApiResourceService.create(params, options);
                }
                return UserApiResourceService.update(params, options);
            },
            removeByPublishViewId: UserApiResourceService.removeByPublishViewId
        } as CommonCrudApi<UserDto>;
    }
    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 600
        };
    }

    getListColumnNameExcel(): string[] {
        return ['stt', 'UserName', 'Name', 'PhoneNumber', 'Email', 'status']
    }
}

export default UserListStore;
