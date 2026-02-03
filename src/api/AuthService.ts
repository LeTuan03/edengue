import {axios, basePath, CommonResultDtoOfJwtDto, getConfigs, IRequestConfig, IRequestOptions} from './index.defs';

export class AuthService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static login(options: IRequestOptions = {}): Promise<CommonResultDtoOfJwtDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/auth/login';

      const configs: IRequestConfig = getConfigs('post', 'application/x-www-form-urlencoded', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static logout(options: IRequestOptions = {}): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/auth/logout';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static refreshToken(options: IRequestOptions = {}): Promise<CommonResultDtoOfJwtDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/auth/refresh-token';

      const configs: IRequestConfig = getConfigs('post', 'application/x-www-form-urlencoded', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPasswordHash(
    params: {
      /**  */
      raw?: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/auth/get-password-hash';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
      configs.params = { raw: params['raw'] };

      axios(configs, resolve, reject);
    });
  }
}
