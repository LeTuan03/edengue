import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import { MediaActivityReportApiResourceService } from "@api/my-shop/MediaActivityReportApiResourceService";
import { MediaActivityReportDto } from "@api/my-shop/index.defs";

class MediaActivityReportStore extends CommonListStore<MediaActivityReportDto> {
    getNamespaceLocale(): string {
        return "media-activity-report"
    }

    apiService() {
        return MediaActivityReportApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 600
        };
    }

    getListColumnNameExcel(): string[] {
        return [];
    }
}

export default MediaActivityReportStore;
