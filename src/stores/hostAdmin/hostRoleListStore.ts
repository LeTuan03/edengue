import {IRequestOptions} from "@api/index.defs";
import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {CommonCrudApi} from "@ord-core/base/CommonCrudApi";
import OrdPermissionArrayUtil from "@ord-core/utils/array/ord.permission.array.util";
import {RoleApiResourceService} from "@api/my-shop/RoleApiResourceService";
import {RoleDto} from "@api/my-shop/index.defs";

class HostRoleListStore extends CommonListStore<RoleDto> {
    getNamespaceLocale(): string {
        return "role-list"
    }

    apiService() {
        return {
            getPaged: RoleApiResourceService.getPaged,
            createOrUpdate: (params, options: IRequestOptions) => {
                if (this.createOrUpdateModal.mode === 'addNew') {
                    return RoleApiResourceService.create(params, options);
                }
                return RoleApiResourceService.update(params, options);
            },
            remove: RoleApiResourceService.remove,
        } as CommonCrudApi<RoleDto>;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 800
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: RoleDto, isAddNew: boolean): Promise<any> {
        // if (input.listPermissionName) {
        //     OrdPermissionArrayUtil.includePermissionBase(input.listPermissionName);
        // }
        return input;
    }
}

export default HostRoleListStore;
