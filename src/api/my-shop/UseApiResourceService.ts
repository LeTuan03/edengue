import {
  UserInfoMobileDto,
  GenderEnum,
  CommonResultDtoUserInfoMobileDto,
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

export class UseApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: UserInfoMobileDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoUserInfoMobileDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/user/update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static qr(options: IRequestOptions = {}): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/user/qr';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static info(options: IRequestOptions = {}): Promise<CommonResultDtoUserInfoMobileDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/user/info';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
