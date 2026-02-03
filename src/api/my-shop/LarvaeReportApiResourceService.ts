import {
  LarvaeReportDto,
  CommonResultDtoLarvaeReportDto,
  LarvaeReportPageInputDto,
  DateRangeDto,
  ExportPagedInput,
  DateRangeDateTime,
  BasePagedResultDtoLarvaeReportDto,
  CommonResultDtoBasePagedResultDtoLarvaeReportDto,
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

export class LarvaeReportApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: LarvaeReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoLarvaeReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-report/update';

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
  ): Promise<CommonResultDtoLarvaeReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-report/remove/{removeId}';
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
      body?: LarvaeReportPageInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoLarvaeReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-report/get-paged';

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
      body?: LarvaeReportPageInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBasePagedResultDtoLarvaeReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-report/get-paged-mobile';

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
      body?: LarvaeReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoLarvaeReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-report/create';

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
      body?: LarvaeReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoLarvaeReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-report/create-or-update';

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
  ): Promise<LarvaeReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-report/get-by-id/{id}';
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
  ): Promise<CommonResultDtoLarvaeReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-report/get-by-id-mobile/{id}';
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
  ): Promise<CommonResultDtoLarvaeReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-report/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
