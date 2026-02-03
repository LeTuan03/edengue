import {
  UserRegisterDto,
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

export class RegisterApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static register(
    params: {
      /** requestBody */
      body?: UserRegisterDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoJWTToken> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/register/register';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
