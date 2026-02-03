import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { IRequestOptions, RiskAssessmentsDto } from "@api/my-shop/index.defs";
import { RiskAssessmentsApiResourceService } from "@api/my-shop/RiskAssessmentsApiResourceService";

class RiskAssessmentAnswerStore extends CommonListStore<RiskAssessmentsDto> {
    getNamespaceLocale(): string {
        return "risk-assessment-answer";
    }

    // @ts-ignore
    apiService() {
        if (this.createOrUpdateModal.mode === 'addNew')
            RiskAssessmentsApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => RiskAssessmentsApiResourceService.create(params, options);
        else if (this.createOrUpdateModal.mode === 'update')
            RiskAssessmentsApiResourceService.createOrUpdate = (params: {
                body: any
            }, options: IRequestOptions) => RiskAssessmentsApiResourceService.update(params, options);
        return RiskAssessmentsApiResourceService;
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

export default RiskAssessmentAnswerStore;
