import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {IRequestOptions, UserDto} from "@api/index.defs";
import {UserApiResourceService} from "@api/my-shop/UserApiResourceService";
import {CommonCrudApi} from "@ord-core/base/CommonCrudApi";
import {HostUserApiResourceService} from "@api/my-shop/HostUserApiResourceService";

class HostUserListStore extends CommonListStore<UserDto> {
    getNamespaceLocale(): string {
        return "user-list"
    }

    apiService() {
        return {
            getPaged: HostUserApiResourceService.getPaged,
            exportPagedResult: HostUserApiResourceService.exportPagedResult,
            createOrUpdate: (params, options: IRequestOptions) => {
                if (this.createOrUpdateModal.mode === 'addNew') {
                    return HostUserApiResourceService.create(params, options);
                }
                return HostUserApiResourceService.update(params, options);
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
        return []
    }
}

export default HostUserListStore;
