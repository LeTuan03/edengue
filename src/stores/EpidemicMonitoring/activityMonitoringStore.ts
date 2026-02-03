import {
  CommonListStore,
  ICreateOrUpdateModal,
} from "@ord-core/base/CommonListStore";
import { CommonCrudApi } from "@ord-core/base/CommonCrudApi";
import { NotificationDto } from "@api/my-shop/index.defs";
import { ActivityMonitoringReportApiResourceService } from "@api/my-shop/ActivityMonitoringReportApiResourceService";

class ActivityMonitoringReportStore extends CommonListStore<NotificationDto> {
  getNamespaceLocale(): string {
    return "activity-monitoring-report";
  }

  apiService() {
    return {
      getPaged: ActivityMonitoringReportApiResourceService.getPagedReport,
    } as CommonCrudApi<NotificationDto>;
  }

  getInitModal(): ICreateOrUpdateModal {
    return {
      width: 800,
    };
  }

  getListColumnNameExcel(): string[] {
    return [];
  }

}
export default ActivityMonitoringReportStore;
