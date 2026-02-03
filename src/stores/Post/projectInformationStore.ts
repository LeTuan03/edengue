import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {IRequestOptions, ProjectInformationDto } from "@api/my-shop/index.defs";
import { ProjectInformationApiResourceService } from "@api/my-shop/ProjectInformationApiResourceService";

class ProjectInformationStore extends CommonListStore<ProjectInformationDto> {
    getNamespaceLocale(): string {
        return "project-infomation";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            ProjectInformationApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ProjectInformationApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            ProjectInformationApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => ProjectInformationApiResourceService.update(params, options);
        return ProjectInformationApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: "1300px",
        };
    }

    getListColumnNameExcel(): string[] {
        return []
    }

    initFormValueWhenOpenModal(): any {
        return this.initForm;
    }
    initForm = {}
}

export default ProjectInformationStore;
