import {
  NotificationDto,
  NotificationTypeEnum,
  NotificationStatusEnum,
  NotificationToUserDto,
  NotificationReadStatusEnum,
  CommonResultDtoNotificationDto,
  CommonResultDtoBoolean,
  CommonResultDtoObject,
  NotificationPagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  CounterByIsActivedStatusDto,
  CounterByIsActivedItem,
  BasePagedResultDtoObject,
  CommonResultDtoBasePagedResultDtoNotificationDto,
  BasePagedResultDtoNotificationDto,
  CommonResultDtoNotificationHeaderDto,
  NotificationHeaderDto,
  NotificationUserDto,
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

export class SystemNotificationsApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: NotificationDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoNotificationDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system-notifications/update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static updateReadById(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system-notifications/update-read-by-id/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static updateReadAll(options: IRequestOptions = {}): Promise<CommonResultDtoBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system-notifications/update-read-all';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static sendById(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system-notifications/send-by-id/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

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
      let url = basePath + '/api/system-notifications/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getCount(
    params: {
      /**  */
      input: NotificationPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CounterByIsActivedStatusDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system-notifications/getCount';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);
      configs.params = { input: params['input'] };

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPaged(
    params: {
      /** requestBody */
      body?: NotificationPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoObject> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system-notifications/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagedMobile(
    params: {
      /** requestBody */
      body?: NotificationPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBasePagedResultDtoNotificationDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system-notifications/get-paged-mobile';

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
      body?: NotificationDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoNotificationDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system-notifications/create';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static createOrUpdate(
    params: {
      /** requestBody */
      body?: NotificationDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoObject> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system-notifications/create-or-update';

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
  ): Promise<NotificationDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system-notifications/get-by-id/{id}';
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
      let url = basePath + '/api/system-notifications/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getByCurrentUser(options: IRequestOptions = {}): Promise<CommonResultDtoNotificationHeaderDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/system-notifications/get-by-current-user';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
