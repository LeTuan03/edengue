import {
  TestEmailDto,
  CommonResultDtoBoolean,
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

export class SendEmailApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static sendTestEmail(
    params: {
      /** requestBody */
      body?: TestEmailDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/comment/send-test-email';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
