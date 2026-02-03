import {
  CommonResultDtoReportTestSampleDto,
  ReportTestSampleDto,
  EnumReportTestSampleDtoLevel,
  TypeReportEnum,
  StatusReportEnum,
  ReportTestSampleDetailDto,
  EnumReportTestSampleDetailDtoType,
  GeoJsonPoint,
  AggregateCaseProperties,
  AddressStand,
  EnumReportTestSampleDetailDtoLevel,
  ReportPagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  EnumReportPagedInputDtoLevel,
  BasePagedResultDtoReportPagedViewTreeDto,
  ReportPagedViewTreeDto,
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

export class ReportTestSampleApiResourceService {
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
  ): Promise<CommonResultDtoReportTestSampleDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/test-sample/validate-import-excel';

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
      body?: ReportTestSampleDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportTestSampleDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/test-sample/update';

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
  ): Promise<CommonResultDtoReportTestSampleDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/test-sample/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static importExcel(
    params: {
      /** requestBody */
      body?: ReportTestSampleDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportTestSampleDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/test-sample/import-excel';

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
      let url = basePath + '/api/test-sample/get-paged';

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
      let url = basePath + '/api/test-sample/get-data-expand';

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
      body?: ReportTestSampleDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportTestSampleDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/test-sample/create';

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
      body?: ReportTestSampleDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportTestSampleDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/test-sample/create-or-update';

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
      let url = basePath + '/api/test-sample/print-report-by-id/{id}';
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
  ): Promise<ReportTestSampleDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/test-sample/get-by-id/{id}';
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
  ): Promise<CommonResultDtoReportTestSampleDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/test-sample/get-by-id-common-result/{id}';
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
      let url = basePath + '/api/test-sample/export-excel-by-id/{id}';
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
      let url = basePath + '/api/test-sample/download-template-import/{communeId}';
      url = url.replace('{communeId}', params['communeId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
