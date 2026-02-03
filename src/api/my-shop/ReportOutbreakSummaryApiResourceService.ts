import {
  CommonResultDtoReportOutbreakSummaryImportTotalOutputDto,
  ReportOutbreakSummaryImportTotalOutputDto,
  ReportOutbreakSummaryImportOutputDto,
  EnumReportOutbreakSummaryImportOutputDtoLevel,
  TypeReportEnum,
  StatusReportEnum,
  ReportOutbreakDetailDto,
  GeoJsonPoint,
  AggregateCaseProperties,
  AddressStand,
  EnumReportOutbreakDetailDtoLevel,
  ReportOutbreakDetailSummaryDto,
  FileImportErrorDto,
  ReportOutbreakSummaryDto,
  EnumReportOutbreakSummaryDtoLevel,
  CommonResultDtoReportOutbreakSummaryDto,
  ReportPagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  EnumReportPagedInputDtoLevel,
  BasePagedResultDtoReportPagedViewTreeDto,
  ReportPagedViewTreeDto,
  ReportTemplateInputDto,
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

export class ReportOutbreakSummaryApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static validateImportMultiExcel(
    params: {
      /**  */
      templateInput: string;
      /**  */
      files: [];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportOutbreakSummaryImportTotalOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/validate-import-multi-excel';

      const configs: IRequestConfig = getConfigs('post', 'multipart/form-data', url, options);
      configs.params = { templateInput: params['templateInput'] };

      let data = null;
      data = new FormData();
      if (params['files']) {
        if (Object.prototype.toString.call(params['files']) === '[object Array]') {
          for (const item of params['files']) {
            data.append('files', item as any);
          }
        } else {
          data.append('files', params['files'] as any);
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
      body?: ReportOutbreakSummaryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportOutbreakSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/update';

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
  ): Promise<CommonResultDtoReportOutbreakSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static importHamlet(
    params: {
      /**  */
      file: any;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/import-hamlet';

      const configs: IRequestConfig = getConfigs('post', 'multipart/form-data', url, options);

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
  static importExcel(
    params: {
      /** requestBody */
      body?: ReportOutbreakSummaryImportTotalOutputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportOutbreakSummaryImportTotalOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/import-excel';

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
  ): Promise<BasePagedResultDtoReportPagedViewTreeDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getDataExpand(
    params: {
      /** requestBody */
      body?: ReportPagedViewTreeDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/get-data-expand';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static downloadTemplateImport(
    params: {
      /** requestBody */
      body?: ReportTemplateInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/download-template-import';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static downloadTemplateImportZip(
    params: {
      /** requestBody */
      body?: ReportTemplateInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/download-template-import-zip';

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
      body?: ReportOutbreakSummaryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportOutbreakSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/create';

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
      body?: ReportOutbreakSummaryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportOutbreakSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static calculateByAdmin(
    params: {
      /** requestBody */
      body?: ReportPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/calculate-by-admin';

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
      let url = basePath + '/api/dengue-case/report-outbreak-summary/print-report-by-id/{id}';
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
  ): Promise<ReportOutbreakSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/get-by-id/{id}';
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
  ): Promise<CommonResultDtoReportOutbreakSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/report-outbreak-summary/get-by-id-common-result/{id}';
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
      let url = basePath + '/api/dengue-case/report-outbreak-summary/export-excel-by-id/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
