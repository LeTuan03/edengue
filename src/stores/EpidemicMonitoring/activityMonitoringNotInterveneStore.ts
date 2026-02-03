import {
  CommonListStore,
  ICreateOrUpdateModal,
} from "@ord-core/base/CommonListStore";
import { CommonCrudApi } from "@ord-core/base/CommonCrudApi";
import { NotificationDto } from "@api/my-shop/index.defs";
import { ActivityMonitoringReportApiResourceService } from "@api/my-shop/ActivityMonitoringReportApiResourceService";

class ActivityMonitoringNotInterveneStore extends CommonListStore<NotificationDto> {
  getNamespaceLocale(): string {
    return "activity-monitoring-intervention";
  }

  apiService() {
    return {
      getPaged: ActivityMonitoringReportApiResourceService.getPagedIntervention,
    } as CommonCrudApi<NotificationDto>;
  }

  getInitModal(): ICreateOrUpdateModal {
    return {
      width: 1300,
    };
  }

  getListColumnNameExcel(): string[] {
    return [];
  }

}
export default ActivityMonitoringNotInterveneStore;
