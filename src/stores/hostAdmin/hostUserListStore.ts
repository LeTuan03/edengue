import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {IRequestOptions, UserDto} from "@api/index.defs";
import {CommonCrudApi} from "@ord-core/base/CommonCrudApi";
import {HostUserApiResourceService} from "@api/my-shop/HostUserApiResourceService";
import uiUtils from "@ord-core/utils/ui.utils";

class HostUserListStore extends CommonListStore<UserDto> {
    getNamespaceLocale(): string {
        return "user-list"
    }

    apiService() {
        return {
            getPaged: HostUserApiResourceService.getPaged,
            createOrUpdate: (params, options: IRequestOptions) => {
                if (this.createOrUpdateModal.mode === 'addNew') {
                    return HostUserApiResourceService.create(params, options);
                }
                return HostUserApiResourceService.update(params, options);
            },
            remove: HostUserApiResourceService.remove,
        } as CommonCrudApi<UserDto>;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 1000
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    openViewModal(d: any, isEdit: boolean) {
        HostUserApiResourceService.getById({
            id: d.id || "",
        }).then((result) => {
            if(result){
                if (isEdit) {
                    this.openUpdateModal(result);
                } else {
                    this.openViewDetailModal(result);
                }
            }else{
                uiUtils.showCatchError('Lỗi')
            }

        });
    }
}

export default HostUserListStore;
