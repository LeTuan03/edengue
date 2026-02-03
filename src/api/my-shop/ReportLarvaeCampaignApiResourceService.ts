import {
  CommonResultDtoReportLarvaeEradicationCampaignDto,
  ReportLarvaeEradicationCampaignDto,
  StatusReportEnum,
  LarvaeCampaignTypeEnum,
  ReportLarvaeCampaignDetailDto,
  EnumReportLarvaeCampaignDetailDtoType,
  GeoJsonPoint,
  AggregateCaseProperties,
  AddressStand,
  LarvaeCampaignChemicalSprayingEnum,
  LevelReportLarvaeCampaignEnum,
  ReportLarvaeCampaignPrintByIdDto,
  LarvaeCampaignTemplateModeEnum,
  ReportPagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  EnumReportPagedInputDtoLevel,
  TypeReportEnum,
  BasePagedResultDtoReportPagedViewDto,
  ReportPagedViewDto,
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

export class ReportLarvaeCampaignApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static validateImportExcel(
    params: {
      /**  */
      communeId: string;
      /**  */
      file: any;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportLarvaeEradicationCampaignDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/validate-import-excel';

      const configs: IRequestConfig = getConfigs('post', 'multipart/form-data', url, options);
      configs.params = { communeId: params['communeId'] };

      let data = null;
      data = new FormData();
      if (params['file']) {
        if (Object.prototype.toString.call(params['file']) === '[object Array]') {
          for (const item of params['file']) {
            data.append('file', item as any);
          }
        } else {
          data.append('file', params['file'] as any);
        }
      }

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: ReportLarvaeEradicationCampaignDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportLarvaeEradicationCampaignDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/update';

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
  ): Promise<CommonResultDtoReportLarvaeEradicationCampaignDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static printReportById(
    params: {
      /** requestBody */
      body?: ReportLarvaeCampaignPrintByIdDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/print-report-by-id';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static importExcel(
    params: {
      /** requestBody */
      body?: ReportLarvaeEradicationCampaignDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportLarvaeEradicationCampaignDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/import-excel';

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
      body?: ReportPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoReportPagedViewDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportExcelById(
    params: {
      /** requestBody */
      body?: ReportLarvaeCampaignPrintByIdDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/export-excel-by-id';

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
      body?: ReportLarvaeEradicationCampaignDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportLarvaeEradicationCampaignDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/create';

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
      body?: ReportLarvaeEradicationCampaignDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportLarvaeEradicationCampaignDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/create-or-update';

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
  ): Promise<ReportLarvaeEradicationCampaignDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/get-by-id/{id}';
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
  ): Promise<CommonResultDtoReportLarvaeEradicationCampaignDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static downloadTemplateImport(
    params: {
      /**  */
      communeId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/download-template-import/{communeId}';
      url = url.replace('{communeId}', params['communeId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
