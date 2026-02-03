import {
  RemoveEntityInputDto,
  CommonResultDtoPartnerTransactionDto,
  PartnerTransactionDto,
  MoveTypeEnum,
  PayDebtDto,
  PaymentMethodEnum,
  DebtInfo_DetailsDto,
  PaymentDeadlineStatus,
  CommonResultDtoBoolean,
  PartnerTransGetPageInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoPartnerTransactionDto,
  CruPartnerDebtInputDto,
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

export class CustomerTransactionApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static removeByPublishViewId(
    params: {
      /** requestBody */
      body?: RemoveEntityInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPartnerTransactionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-transaction/removeByPublishViewId';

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
  ): Promise<CommonResultDtoPartnerTransactionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-transaction/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static payDebt(
    params: {
      /** requestBody */
      body?: PayDebtDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-transaction/pay-debt';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPaged(
    params: {
      /** requestBody */
      body?: PartnerTransGetPageInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoPartnerTransactionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-transaction/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static cruPartnerDebt(
    params: {
      /** requestBody */
      body?: CruPartnerDebtInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-transaction/cru-partner-debt';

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
      body?: PartnerTransactionDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPartnerTransactionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-transaction/create-or-update';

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
  ): Promise<PartnerTransactionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-transaction/get-by-id/{id}';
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
  ): Promise<CommonResultDtoPartnerTransactionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-transaction/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static deletePartnerDebt(
    params: {
      /**  */
      transactionId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-transaction/delete-partner-debt';

      const configs: IRequestConfig = getConfigs('delete', 'application/json', url, options);
      configs.params = { transactionId: params['transactionId'] };

      axios(configs, resolve, reject);
    });
  }
}
