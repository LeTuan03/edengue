import {
  RiskAssessmentQuestionDto,
  EnumRiskAssessmentQuestionDtoQuestionType,
  RiskAssessmentQuestionDetailDto,
  CommonResultDtoRiskAssessmentQuestionDto,
  BasePagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoRiskAssessmentQuestionDto,
  CommonResultDtoListRiskAssessmentQuestionDto,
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

export class RiskAssessmentQuestionApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: RiskAssessmentQuestionDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoRiskAssessmentQuestionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/question/update';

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
  ): Promise<CommonResultDtoRiskAssessmentQuestionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/question/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPaged(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoRiskAssessmentQuestionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/question/get-paged';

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
      body?: RiskAssessmentQuestionDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoRiskAssessmentQuestionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/question/create';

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
      body?: RiskAssessmentQuestionDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoRiskAssessmentQuestionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/question/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getQuestion(options: IRequestOptions = {}): Promise<CommonResultDtoListRiskAssessmentQuestionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/question/get-question';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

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
  ): Promise<RiskAssessmentQuestionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/question/get-by-id/{id}';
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
  ): Promise<CommonResultDtoRiskAssessmentQuestionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/risk-assessments/question/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
