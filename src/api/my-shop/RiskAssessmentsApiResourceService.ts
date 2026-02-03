import {
  RiskAssessmentsDto,
  RiskAssessmentsDetailDto,
  CommonResultDtoRiskAssessmentsDto,
  RiskAssessmentsPagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  EnumRiskAssessmentsPagedInputDtoRiskLevel,
  BasePagedResultDtoRiskAssessmentPageViewDto,
  RiskAssessmentPageViewDto,
  EnumRiskAssessmentPageViewDtoRiskLevel,
  CommonResultDtoBasePagedResultDtoRiskAssessmentPageViewDto,
  RiskAssessmentDetailDto,
  EnumRiskAssessmentDetailDtoRiskLevel,
  RiskAssessmentQuestionViewDto,
  EnumRiskAssessmentQuestionViewDtoQuestionType,
  RiskAssessmentQuestionDetailDto,
  CommonResultDtoRiskAssessmentDetailDto,
  IList,
  List,
  IListResult,
  ListResultDto,
  IPagedResult,
  PagedResultDto,
  Dictionary,
  IDictionary,
  IRequestOptions,
  IRequestConfig,
  getConfigs,
  axios,
  basePath
} from './index.defs';

export class RiskAssessmentsApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: RiskAssessmentsDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoRiskAssessmentsDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/answer/update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static remove(
    params: {
      /**  */
      removeId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoRiskAssessmentsDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/answer/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getRiskLevel(
    params: {
      /** requestBody */
      body?: RiskAssessmentsDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/answer/get-risk-level';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPaged(
    params: {
      /** requestBody */
      body?: RiskAssessmentsPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoRiskAssessmentPageViewDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/answer/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagedMobile(
    params: {
      /** requestBody */
      body?: RiskAssessmentsPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBasePagedResultDtoRiskAssessmentPageViewDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/answer/get-paged-mobile';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportExcelReport(
    params: {
      /** requestBody */
      body?: RiskAssessmentsPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/answer/export-excel-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static create(
    params: {
      /** requestBody */
      body?: RiskAssessmentsDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoRiskAssessmentsDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/answer/create';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static createOrUpdate(
    params: {
      /** requestBody */
      body?: RiskAssessmentsDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoRiskAssessmentsDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/answer/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getById(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<RiskAssessmentDetailDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/answer/get-by-id/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getByIdMobile(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoRiskAssessmentDetailDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/answer/get-by-id-mobile/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getByIdCommonResult(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoRiskAssessmentDetailDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/answer/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
