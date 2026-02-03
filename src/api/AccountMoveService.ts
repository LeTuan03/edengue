import {
    AccountMoveDto,
    AccountMovePagingInputDto,
    axios,
    basePath,
    CommonResultDtoOfBoolean,
    CommonResultDtoOfCashbookStatisticsOutputDto,
    DebtInfo_DetailsDto,
    DebtInfoDto,
    getConfigs,
    IRequestConfig,
    IRequestOptions,
    MOVE_TYPE,
    PagedResultDtoOfAccountMoveDto,
    SummaryPaggingAcountMove
} from './index.defs';

export class AccountMoveService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getPaged(
    params: {
      /** requestBody */
      body?: AccountMovePagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<PagedResultDtoOfAccountMoveDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/account-move/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static summaryAcountMove(
    params: {
      /** requestBody */
      body?: AccountMovePagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<SummaryPaggingAcountMove[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/account-move/summary-acount-move';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static cruAcountMove(
    params: {
      /** requestBody */
      body?: AccountMoveDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoOfBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/account-move/cru-acount-move';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getDebtDetailsInAccMove(
    params: {
      /**  */
      accountMoveId: number;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<DebtInfo_DetailsDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/account-move/get-debt-details-in-acc-move/{accountMoveId}';
      url = url.replace('{accountMoveId}', params['accountMoveId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPartnerDebtInfo(
    params: {
      /**  */
      partnerId: number;
      /**  */
      moveType?: MOVE_TYPE;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<DebtInfoDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/account-move/get-partner-debt-info/{partnerId}';
      url = url.replace('{partnerId}', params['partnerId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
      configs.params = { moveType: params['moveType'] };

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static destroyAcountMove(
    params: {
      /**  */
      id: number;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoOfBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/account-move/{id}/destroy-acount-move';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static deleteAcountMove(
    params: {
      /**  */
      id: number;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoOfBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/account-move/{id}/delete-acount-move';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('delete', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static cashbookStatistics(
    params: {
      /** requestBody */
      body?: AccountMovePagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoOfCashbookStatisticsOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/account-move/cashbook-statistics';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
