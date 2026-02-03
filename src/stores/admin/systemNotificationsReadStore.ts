import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { SystemNotificationsApiResourceService } from "@api/my-shop/SystemNotificationsApiResourceService";
import { NotificationDto, NotificationStatusEnum } from "@api/my-shop/index.defs";

class SystemNotificationsReadStore extends CommonListStore<NotificationDto> {
    getNamespaceLocale(): string {
        return "notification";
    }

    // @ts-ignore
    apiService() {
        return SystemNotificationsApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 1000
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    override async beforeSaveEntity(input: NotificationDto, isAddNew: boolean): Promise<any> {
        return input;
    }

    initFormValueWhenOpenModal(): any {
        return this.initForm;
    }
    initForm = {status:NotificationStatusEnum.CREATED}
}

export default SystemNotificationsReadStore;
