import {
  UpdateUserDto,
  CommonResultDtoUserDto,
  UserDto,
  UserPartnerEmployeeDto,
  GenderEnum,
  CommonResultDtoUserPartnerEmployeeTokenDto,
  UserPartnerEmployeeTokenDto,
  JWTToken,
  UpdateUserInfoDto,
  CommonResultDtoUpdateUserInfoDto,
  RemoveEntityInputDto,
  ValidateUserExcelItemDto,
  ValidUserErrorDto,
  UserGetPagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoUserPartnerEmployeePagedDto,
  UserPartnerEmployeePagedDto,
  BasePagedInputDto,
  CounterByIsActiveResultSharedDto,
  CreateUserDto,
  CommonResultDtoUserPartnerEmployeeDto,
  ChangePasswordByAdminDto,
  ChangeActiveDto,
  CommonResultDtoUserInfoOutputDto,
  UserInfoOutputDto,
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

export class UserApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: UpdateUserDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoUserDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static updateUser(
    params: {
      /** requestBody */
      body?: UserPartnerEmployeeDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoUserPartnerEmployeeTokenDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/update-user';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static updateInfo(
    params: {
      /** requestBody */
      body?: UpdateUserInfoDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoUpdateUserInfoDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/update-info';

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
  ): Promise<CommonResultDtoUserDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/removeByPublishViewId';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static removeUser(
    params: {
      /** requestBody */
      body?: RemoveEntityInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoUserDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/remove-user';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static validateData(
    params: {
      /** requestBody */
      body?: ValidateUserExcelItemDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/import/validate-data';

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
      body?: ValidateUserExcelItemDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/import-excel';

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
      body?: UserGetPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoUserPartnerEmployeePagedDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/get-paged';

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
      let url = basePath + '/api/auth-plugin/user/get-count';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportPagedResult(
    params: {
      /** requestBody */
      body?: UserGetPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/export-paged-result';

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
      body?: CreateUserDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoUserDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/create';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static createUser(
    params: {
      /** requestBody */
      body?: UserPartnerEmployeeDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoUserPartnerEmployeeDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/create-user';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static changePassword(
    params: {
      /** requestBody */
      body?: ChangePasswordByAdminDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/change-password';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static changeActive(
    params: {
      /** requestBody */
      body?: ChangeActiveDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/change-active';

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
      let url = basePath + '/api/auth-plugin/user/template-import-excel';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getInfo(options: IRequestOptions = {}): Promise<CommonResultDtoUserInfoOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/get-info';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getComboOptionsHostUsers(options: IRequestOptions = {}): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/get-combo-options-host-users';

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
  ): Promise<CommonResultDtoUserPartnerEmployeeDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/user/get-by-id/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
