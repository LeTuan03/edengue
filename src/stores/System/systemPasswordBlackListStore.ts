import {
  CommonListStore,
  ICreateOrUpdateModal,
} from "@ord-core/base/CommonListStore";
import { CommonCrudApi } from "@ord-core/base/CommonCrudApi";
import { IRequestOptions, SystemDictionaryDto } from "@api/my-shop/index.defs";
import { SystemDictionaryPasswordBlackListApiResourceService } from "@api/my-shop/SystemDictionaryPasswordBlackListApiResourceService";

class SystemPasswordBlackListStore extends CommonListStore<SystemDictionaryDto> {
  getNamespaceLocale(): string {
    return "dic-blacklist";
  }

  apiService() {
    return {
      getPaged: SystemDictionaryPasswordBlackListApiResourceService.getPaged,
      createOrUpdate: (params, options: IRequestOptions) => {
        if (this.createOrUpdateModal.mode === "addNew") {
          return SystemDictionaryPasswordBlackListApiResourceService.create(params, options);
        }
        return SystemDictionaryPasswordBlackListApiResourceService.update(params, options);
      },
      remove: (params, options) => {
        return SystemDictionaryPasswordBlackListApiResourceService.remove(
          {
            removeId: params.removeId,
          },
          options
        );
      },
      // exportPagedResult:StockInventoryApiResoureService.exportPagedResult
    } as CommonCrudApi<SystemDictionaryDto>;
  }

  getInitModal(): ICreateOrUpdateModal {
    return {
      width: 600,
    };
  }

  getListColumnNameExcel(): string[] {
    return [];
  }

}
export default SystemPasswordBlackListStore;
