import {
  AppBootstrapDto,
  UserInformationDto,
  User,
  GenderEnum,
  LanguageEnum,
  EnumAppBootstrapDtoTheme,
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

export class AppBoostrapApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getBoostrap(options: IRequestOptions = {}): Promise<AppBootstrapDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/auth-plugin/information/get-boostrap';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
