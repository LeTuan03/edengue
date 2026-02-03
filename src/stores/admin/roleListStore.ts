import { IRequestOptions } from "@api/index.defs";
import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { CommonCrudApi } from "@ord-core/base/CommonCrudApi";
import OrdPermissionArrayUtil from "@ord-core/utils/array/ord.permission.array.util";
import { RoleApiResourceService } from "@api/my-shop/RoleApiResourceService";
import { RoleDto } from "@api/my-shop/index.defs";
import uiUtils from "@ord-core/utils/ui.utils";
import Utils from "@ord-core/utils/utils";
import {l} from "@ord-core/language/lang.utils";

class RoleListStore extends CommonListStore<RoleDto> {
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
            removeByPublishViewId: RoleApiResourceService.removeByPublishViewId,
            exportPagedResult: RoleApiResourceService.exportPagedResult
        } as CommonCrudApi<RoleDto>;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 800,
        };
    }

    getListColumnNameExcel(): string[] {
        return ['stt']
    }

    override async beforeSaveEntity(input: RoleDto, isAddNew: boolean): Promise<any> {
        if (input.listPermissionName) {
            OrdPermissionArrayUtil.includePermissionBase(input.listPermissionName);
        }
        return input;
    }

    openViewModal(d: any, isEdit: boolean) {
        RoleApiResourceService.getById({
            id: d.publishViewId || "",
        }).then((result) => {
            if (Utils.isNullOrEmpty(result)) {
                    uiUtils.showError(l.trans(this.getNamespaceLocale() + '.notFound', null));
                } else {
            d.listPermissionName = result.listPermissionName;
            if (isEdit) {
                this.openUpdateModal(d);
            } else {
                this.openViewDetailModal(d);
            }
        }});
    }
}

export default RoleListStore;
