import {axios, basePath, getConfigs, IRequestConfig, IRequestOptions} from './index.defs';

export class CommentService {


  /**
   *
   */
  static sendComment(
    params: {
      /** requestBody */
      body?: any;
    } = {} as any,
    options: IRequestOptions = {}): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/comment/send-commment';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);
      let data = params.body;

      configs.data = data;
      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static sendTestEmail(
    params: {
      /** requestBody */
      body?: any;
    } = {} as any,
    options: IRequestOptions = {}): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/comment/send-test-email';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);
      let data = params.body;

      configs.data = data;
      axios(configs, resolve, reject);
    });
  }
 
}
