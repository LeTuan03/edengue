import {axios, basePath, getConfigs, IRequestConfig, IRequestOptions,} from './index.defs';

export class SystemNotificationsService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getList(
    options: IRequestOptions = {}
  ): Promise<any[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system/notifications/get-list';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getTotal(
    options: IRequestOptions = {}
  ): Promise<any[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system/notifications/get-total';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  // /**
  //  *
  //  */
  static updateRead(
    params: {
      /**  */
      publishId?: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system/notifications/update-read/{publishId}';
      url = url.replace('{publishId}', params['publishId'] + '');
      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
      axios(configs, resolve, reject);
    });
  }
  // /**
  //  *
  //  */
  // static createOrUpdate(
  //   params: {
  //     /** requestBody */
  //     body?: HrDepartmentDto;
  //   } = {} as any,
  //   options: IRequestOptions = {}
  // ): Promise<CommonResultDtoHrDepartmentDto> {
  //   return new Promise((resolve, reject) => {
  //     let url = basePath + '/api/pos/department/create-or-update';

  //     const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

  //     let data = params.body;

  //     configs.data = data;

  //     axios(configs, resolve, reject);
  //   });
  // }
  // /**
  //  *
  //  */
  // static exportPagedResult(
  //   params: {
  //     /** requestBody */
  //     body?: BasePagedInputDto;
  //   } = {} as any,
  //   options: IRequestOptions = {}
  // ): Promise<any> {
  //   return new Promise((resolve, reject) => {
  //     let url = basePath + '/api/pos/department/export-paged-result';

  //     const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

  //     let data = params.body;

  //     configs.data = data;

  //     axios(configs, resolve, reject);
  //   });
  // }
  // /**
  //  *
  //  */
  // static getById(
  //   params: {
  //     /**  */
  //     findIdHash?: string;
  //   } = {} as any,
  //   options: IRequestOptions = {}
  // ): Promise<HrDepartmentDto> {
  //   return new Promise((resolve, reject) => {
  //     let url = basePath + '/api/pos/department/get-by-id/{findIdHash}';
  //     url = url.replace('{findIdHash}', params['findIdHash'] + '');
  //     const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
  //     // configs.params = { findIdHash: params['findIdHash'] };

  //     axios(configs, resolve, reject);
  //   });
  // }
  // /**
  //  *
  //  */
  // static remove(
  //   params: {
  //     /**  */
  //     removeHashId: string;
  //   } = {} as any,
  //   options: IRequestOptions = {}
  // ): Promise<CommonResultDtoHrDepartmentDto> {
  //   return new Promise((resolve, reject) => {
  //     let url = basePath + '/api/pos/department/remove/{removeHashId}';
  //     url = url.replace('{removeHashId}', params['removeHashId'] + '');

  //     const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

  //     axios(configs, resolve, reject);
  //   });
  // }
  // /**
  //  *
  //  */
  // static getComboOptions(options: IRequestOptions = {}): Promise<ComboOptionDto[]> {
  //   return new Promise((resolve, reject) => {
  //     let url = basePath + '/api/pos/department/get-combo-options';

  //     const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

  //     axios(configs, resolve, reject);
  //   });
  // }
  // /**
  //  *
  //  */
  // static clearCache(options: IRequestOptions = {}): Promise<any> {
  //   return new Promise((resolve, reject) => {
  //     let url = basePath + '/api/pos/department/clear-cache';

  //     const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

  //     axios(configs, resolve, reject);
  //   });
  // }
}
