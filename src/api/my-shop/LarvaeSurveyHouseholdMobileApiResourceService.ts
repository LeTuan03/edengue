import {
  LarvaeSurveyHouseholdDto,
  LarvaeCampaignTypeEnum,
  StatusReportEnum,
  FileNameAndTokenDto,
  LarvaeSurveyHouseholdDetailDto,
  EnumLarvaeSurveyHouseholdDetailDtoType,
  GeoJsonPoint,
  AggregateCaseProperties,
  AddressStand,
  CommonResultDtoLarvaeSurveyHouseholdDto,
  ReportPagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  EnumReportPagedInputDtoLevel,
  TypeReportEnum,
  BasePagedResultDtoReportPagedViewHouseDto,
  ReportPagedViewHouseDto,
  CommonResultDtoBasePagedResultDtoReportPagedViewHouseDto,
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

export class LarvaeSurveyHouseholdMobileApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static updateMobile(
    params: {
      /** requestBody */
      body?: LarvaeSurveyHouseholdDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/larvae-survey-household/update-mobile';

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
  ): Promise<CommonResultDtoLarvaeSurveyHouseholdDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/larvae-survey-household/remove/{removeId}';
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
      body?: ReportPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoReportPagedViewHouseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/larvae-survey-household/get-paged';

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
      body?: ReportPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBasePagedResultDtoReportPagedViewHouseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/larvae-survey-household/get-paged-mobile';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static downloadFile(
    params: {
      /** requestBody */
      body?: FileNameAndTokenDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/larvae-survey-household/download-file';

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
      body?: LarvaeSurveyHouseholdDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoLarvaeSurveyHouseholdDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/larvae-survey-household/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static createMobile(
    params: {
      /** requestBody */
      body?: LarvaeSurveyHouseholdDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/larvae-survey-household/create-mobile';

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
  ): Promise<LarvaeSurveyHouseholdDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/larvae-survey-household/get-by-id/{id}';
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
  ): Promise<CommonResultDtoLarvaeSurveyHouseholdDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/larvae-survey-household/get-by-id-mobile/{id}';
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
  ): Promise<CommonResultDtoLarvaeSurveyHouseholdDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/larvae-survey-household/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
