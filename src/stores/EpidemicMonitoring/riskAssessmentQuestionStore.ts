import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import {IRequestOptions, RiskAssessmentQuestionDto } from "@api/my-shop/index.defs";
import { RiskAssessmentQuestionApiResourceService } from "@api/my-shop/RiskAssessmentQuestionApiResourceService";

class RiskAssessmentQuestionStore extends CommonListStore<RiskAssessmentQuestionDto> {
    getNamespaceLocale(): string {
        return "risk-assessment-question";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            RiskAssessmentQuestionApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => RiskAssessmentQuestionApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            RiskAssessmentQuestionApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => RiskAssessmentQuestionApiResourceService.update(params, options);
        return RiskAssessmentQuestionApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 800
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

export default RiskAssessmentQuestionStore;
