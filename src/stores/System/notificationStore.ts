import {
  CommonListStore,
  ICreateOrUpdateModal,
} from "@ord-core/base/CommonListStore";
import { CommonCrudApi } from "@ord-core/base/CommonCrudApi";
import { SystemNotificationsDto } from "@api/my-shop/index.defs";
import { SystemNotificationsApiResourceService } from "@api/my-shop/SystemNotificationsApiResourceService";

class NotificationStore extends CommonListStore<SystemNotificationsDto> {
  getNamespaceLocale(): string {
    return "department";
  }

  apiService() {
    return {
      getPaged: SystemNotificationsApiResourceService.getPaged,
    } as CommonCrudApi<SystemNotificationsDto>;
  }

  getInitModal(): ICreateOrUpdateModal {
    return {
      width: 800,
    };
  }

  getListColumnNameExcel(): string[] {
    return ["stt"];
  }

}
export default NotificationStore;
