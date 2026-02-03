import {
  ProjectInformationDto,
  Author,
  CommonResultDtoProjectInformationDto,
  ProjectRelatedSearchInputDto,
  CommonResultDtoListProjectInformationChildDto,
  ProjectInformationChildDto,
  BasePagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoProjectInformationPageDto,
  ProjectInformationPageDto,
  CommonResultDtoProjectInformationAndRelatedDto,
  ProjectInformationAndRelatedDto,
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

export class ProjectInformationApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: ProjectInformationDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoProjectInformationDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/project/update';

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
  ): Promise<CommonResultDtoProjectInformationDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/project/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getRelated(
    params: {
      /** requestBody */
      body?: ProjectRelatedSearchInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoListProjectInformationChildDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/project/get-related';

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
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoProjectInformationPageDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/project/get-paged';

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
      body?: ProjectInformationDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoProjectInformationDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/project/create';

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
      body?: ProjectInformationDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoProjectInformationDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/project/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getBySlug(
    params: {
      /**  */
      slug: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoProjectInformationAndRelatedDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/project/get-by-slug/{slug}';
      url = url.replace('{slug}', params['slug'] + '');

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
  ): Promise<ProjectInformationDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/project/get-by-id/{id}';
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
  ): Promise<CommonResultDtoProjectInformationDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/project/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
