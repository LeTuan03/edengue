import {
  WidgetWidthUpdateDto,
  CommonResultDtoUserSettingDto,
  UserSettingDto,
  EnumUserSettingDtoThem,
  WidgetSettingDto,
  EnumWidgetSettingDtoKey,
  CommonResultDtoObject,
  BasePagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoObject,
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

export class UserSettingApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static updateWidgetSize(
    params: {
      /** requestBody */
      body?: WidgetWidthUpdateDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoUserSettingDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/user-setting/update-widget-size';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static updateSetting(
    params: {
      /** requestBody */
      body?: UserSettingDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoUserSettingDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/user-setting/update-setting';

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
  ): Promise<CommonResultDtoObject> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/user-setting/remove/{removeId}';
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
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoObject> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/user-setting/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getDefaultSetting(options: IRequestOptions = {}): Promise<CommonResultDtoUserSettingDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/user-setting/get-default-setting';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getByCurrentUser(options: IRequestOptions = {}): Promise<CommonResultDtoUserSettingDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/user-setting/get-by-current-user';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static createOrUpdate(
    params: {
      /** requestBody */
      body?: UserSettingDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoObject> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/user-setting/create-or-update';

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
  ): Promise<UserSettingDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/user-setting/get-by-id/{id}';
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
  ): Promise<CommonResultDtoObject> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/user-setting/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
