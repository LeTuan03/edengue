import {
  SystemMessageDto,
  PartnerTypeEnum,
  MessageTypeEnum,
  MessageStatusEnum,
  DataParamsDto,
  CommonResultDtoBoolean,
  RemoveEntityInputDto,
  CommonResultDtoSystemMessageDto,
  ZNSDto,
  MessagePagingInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoSystemMessageDto,
  CommonResultDtoListTemplateData,
  TemplateData,
  MessageCategoryEnum,
  CommonResultDtoDataTemplateDto,
  DataTemplateDto,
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

export class MessageApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static sendMessage(
    params: {
      /** requestBody */
      body?: SystemMessageDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/message/send-message';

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
  ): Promise<CommonResultDtoSystemMessageDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/message/removeByPublishViewId';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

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
  ): Promise<CommonResultDtoSystemMessageDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/message/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static refreshAccessToken(
    params: {
      /**  */
      input: ZNSDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/message/refresh-access-token';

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
      body?: MessagePagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoSystemMessageDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/message/get-paged';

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
      body?: MessagePagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/message/export-paged-result';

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
      body?: SystemMessageDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoSystemMessageDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/message/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static cancelMessage(
    params: {
      /**  */
      publicVIewId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/message/cancel-message/{publicVIewId}';
      url = url.replace('{publicVIewId}', params['publicVIewId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static pagedListTemplate(
    params: {
      /**  */
      accessToken: string;
      /**  */
      refreshToken: string;
      /**  */
      appId: string;
      /**  */
      secretKey: string;
      /**  */
      offset: number;
      /**  */
      limit: number;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoListTemplateData> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/message/paged-list-template';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
      configs.params = {
        accessToken: params['accessToken'],
        refreshToken: params['refreshToken'],
        appId: params['appId'],
        secretKey: params['secretKey'],
        offset: params['offset'],
        limit: params['limit']
      };

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getInfoByTemplate(
    params: {
      /**  */
      templateTypeId: MessageCategoryEnum;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoDataTemplateDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/message/get-info-by-template/{templateTypeId}';
      url = url.replace('{templateTypeId}', params['templateTypeId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getCurrentTemplate(options: IRequestOptions = {}): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/message/get-current-template';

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
  ): Promise<SystemMessageDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/message/get-by-id/{id}';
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
  ): Promise<CommonResultDtoSystemMessageDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/message/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
