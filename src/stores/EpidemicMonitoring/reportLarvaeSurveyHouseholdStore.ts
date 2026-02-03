import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { IRequestOptions, LarvaeSurveyHouseholdDto } from "@api/my-shop/index.defs";
import { LarvaeSurveyHouseholdApiResourceService } from "@api/my-shop/LarvaeSurveyHouseholdApiResourceService";
import { buildLarvaeSurveyPayload } from "@pages/EpidemicMonitoring/LarvaeCampaign/LarvaeSurveyHousetion/LarvaeSurveyHouseholdCreateOrUpdateForm";

class LarvaeSurveyHouseholdStore extends CommonListStore<LarvaeSurveyHouseholdDto> {
  getNamespaceLocale(): string {
    return "larvae-survey-household";
  }

  // Gán API động theo mode
  // @ts-ignore
  apiService() {
    if (this.createOrUpdateModal.mode === "addNew") {
      LarvaeSurveyHouseholdApiResourceService.createOrUpdate = (
        params: { body: any },
        options: IRequestOptions
      ) => LarvaeSurveyHouseholdApiResourceService.create(params, options);
    } else if (this.createOrUpdateModal.mode === "update") {
      LarvaeSurveyHouseholdApiResourceService.createOrUpdate = (
        params: { body: any },
        options: IRequestOptions
      ) => LarvaeSurveyHouseholdApiResourceService.update(params, options);
    }
    return LarvaeSurveyHouseholdApiResourceService;
  }

  getInitModal(): ICreateOrUpdateModal {
    return {
      width: "90vw",
    };
  }

  getListColumnNameExcel(): string[] {
    return [];
  }

  override async beforeSaveEntity(
    input: LarvaeSurveyHouseholdDto,
    isAddNew: boolean
  ): Promise<any> {
    // ⚡ Dòng quan trọng: chuẩn hoá payload trước khi gửi
    const payload = buildLarvaeSurveyPayload(input);
    return payload;
  }

  initFormValueWhenOpenModal(): any {
    return this.initForm;
  }

  initForm: Partial<LarvaeSurveyHouseholdDto> = {};
}

export default LarvaeSurveyHouseholdStore;
