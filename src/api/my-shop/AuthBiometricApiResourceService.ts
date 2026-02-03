import {
  AuthBiometricDto,
  EnumAuthBiometricDtoStatus,
  CommonResultDtoAuthBiometricRegisterResultDto,
  AuthBiometricRegisterResultDto,
  EnumAuthBiometricRegisterResultDtoStatus,
  LoginBiometricDto,
  CommonResultDtoJWTToken,
  JWTToken,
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

export class AuthBiometricApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static register(
    params: {
      /** requestBody */
      body?: AuthBiometricDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoAuthBiometricRegisterResultDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth/biometric/register';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static login(
    params: {
      /** requestBody */
      body?: LoginBiometricDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoJWTToken> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth/biometric/login';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
