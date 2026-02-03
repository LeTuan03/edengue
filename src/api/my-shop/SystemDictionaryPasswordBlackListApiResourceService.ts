import {
  PasswordBlackListDto,
  DictionaryTypeEnum,
  CommonResultDtoPasswordBlackListDto,
  RemoveEntityInputDto,
  ValidatePasswordBlackListExcelItemDto,
  ValidPasswordBlackListErrorDto,
  BasePagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoPasswordBlackListDto,
  CounterByIsActiveResultSharedDto,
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

export class SystemDictionaryPasswordBlackListApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: PasswordBlackListDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPasswordBlackListDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/system-dictionary/black-list/update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static removeByPublishViewId(
    params: {
      /** requestBody */
      body?: RemoveEntityInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPasswordBlackListDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/system-dictionary/black-list/removeByPublishViewId';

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
  ): Promise<CommonResultDtoPasswordBlackListDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/system-dictionary/black-list/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static validateData(
    params: {
      /** requestBody */
      body?: ValidatePasswordBlackListExcelItemDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/system-dictionary/black-list/import/validate-data';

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
      body?: ValidatePasswordBlackListExcelItemDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/system-dictionary/black-list/import-excel';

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
  ): Promise<BasePagedResultDtoPasswordBlackListDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/system-dictionary/black-list/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getCount(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CounterByIsActiveResultSharedDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/system-dictionary/black-list/get-count';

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
      body?: PasswordBlackListDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPasswordBlackListDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/system-dictionary/black-list/create';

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
      body?: PasswordBlackListDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPasswordBlackListDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/system-dictionary/black-list/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static templateImportExcel(options: IRequestOptions = {}): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/system-dictionary/black-list/template-import-excel';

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
  ): Promise<PasswordBlackListDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/system-dictionary/black-list/get-by-id/{id}';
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
  ): Promise<CommonResultDtoPasswordBlackListDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/system-dictionary/black-list/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
