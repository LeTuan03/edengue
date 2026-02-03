import {
  CommonResultDtoReportLargeScaleSummaryDto,
  ReportLargeScaleSummaryDto,
  EnumReportLargeScaleSummaryDtoLevel,
  TypeReportEnum,
  StatusReportEnum,
  ReportLargeScaleDetailDto,
  EnumReportLargeScaleDetailDtoType,
  GeoJsonPoint,
  AggregateCaseProperties,
  AddressStand,
  EnumReportLargeScaleDetailDtoLevel,
  LargeScaleEpidemicDetail,
  ReportPagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  EnumReportPagedInputDtoLevel,
  BasePagedResultDtoReportPagedViewDto,
  ReportPagedViewDto,
  LarvaeCampaignTypeEnum,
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

export class ReportLargeScaleSummaryApiResourceService {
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
  ): Promise<CommonResultDtoReportLargeScaleSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-large-scale-summary/validate-import-excel';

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
      body?: ReportLargeScaleSummaryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportLargeScaleSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-large-scale-summary/update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static report(
    params: {
      /** requestBody */
      body?: ReportPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportLargeScaleSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-large-scale-summary/report';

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
  ): Promise<CommonResultDtoReportLargeScaleSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-large-scale-summary/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static printReport(
    params: {
      /** requestBody */
      body?: ReportPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-large-scale-summary/print-report';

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
      body?: ReportLargeScaleSummaryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportLargeScaleSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-large-scale-summary/import-excel';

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
      let url = basePath + '/api/dengue-case/report-large-scale-summary/get-paged';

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
      body?: ReportPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-large-scale-summary/export-excel-report';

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
      body?: ReportLargeScaleSummaryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportLargeScaleSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-large-scale-summary/create';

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
      body?: ReportLargeScaleSummaryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportLargeScaleSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-large-scale-summary/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static printReportById(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-large-scale-summary/print-report-by-id/{id}';
      url = url.replace('{id}', params['id'] + '');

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
  ): Promise<ReportLargeScaleSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-large-scale-summary/get-by-id/{id}';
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
  ): Promise<CommonResultDtoReportLargeScaleSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-large-scale-summary/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportExcelById(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-large-scale-summary/export-excel-by-id/{id}';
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
      let url = basePath + '/api/dengue-case/report-large-scale-summary/download-template-import/{communeId}';
      url = url.replace('{communeId}', params['communeId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
