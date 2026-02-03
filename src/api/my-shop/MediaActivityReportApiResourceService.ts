import {
  MediaActivityReportDto,
  MediaActivityReportTypeEnum,
  MediaActivityReportModeEnum,
  CommonResultDtoMediaActivityReportDto,
  MediaActivityReportPagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoMediaActivityReportDto,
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

export class MediaActivityReportApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: MediaActivityReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoMediaActivityReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/media-activity-report/update';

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
  ): Promise<CommonResultDtoMediaActivityReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/media-activity-report/remove/{removeId}';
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
      body?: MediaActivityReportPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoMediaActivityReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/media-activity-report/get-paged';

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
      body?: MediaActivityReportPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/media-activity-report/export-excel-report';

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
      body?: MediaActivityReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoMediaActivityReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/media-activity-report/create';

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
      body?: MediaActivityReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoMediaActivityReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/media-activity-report/create-or-update';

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
  ): Promise<MediaActivityReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/media-activity-report/get-by-id/{id}';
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
  ): Promise<CommonResultDtoMediaActivityReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/media-activity-report/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
