import {
  FeedbackDto,
  GeoJsonPoint,
  CommonResultDtoFeedbackDto,
  FeedbackPagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoFeedbackDto,
  CommonResultDtoBasePagedResultDtoFeedbackDto,
  CommonResultDtoBoolean,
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

export class FeedbackApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: FeedbackDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoFeedbackDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/feedback/update';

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
  ): Promise<CommonResultDtoFeedbackDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/feedback/remove/{removeId}';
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
      body?: FeedbackPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoFeedbackDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/feedback/get-paged';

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
      body?: FeedbackPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBasePagedResultDtoFeedbackDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/feedback/get-paged-mobile';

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
      body?: FeedbackPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/feedback/export-excel-report';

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
      body?: FeedbackDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoFeedbackDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/feedback/create';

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
      body?: FeedbackDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoFeedbackDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/feedback/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static updateReadById(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/feedback/update-read-by-id/{id}';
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
  ): Promise<FeedbackDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/feedback/get-by-id/{id}';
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
  ): Promise<CommonResultDtoFeedbackDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/feedback/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
