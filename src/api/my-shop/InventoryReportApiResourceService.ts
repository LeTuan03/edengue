import {
  InventoryReportInputDto,
  DateRangeDto,
  ExportPagedInput,
  CommonResultDtoInventoryTransactionReportResponse,
  InventoryTransactionReportResponse,
  InventoryQtyTransactionDto,
  InventoryTransactionDto,
  CommonResultDtoInventoryTransactionDetailReportResponse,
  InventoryTransactionDetailReportResponse,
  InventoryTransactionDetailDto,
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

export class InventoryReportApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static transaction(
    params: {
      /** requestBody */
      body?: InventoryReportInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoInventoryTransactionReportResponse> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/inventory/transaction';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static transactionDetail(
    params: {
      /** requestBody */
      body?: InventoryReportInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoInventoryTransactionDetailReportResponse> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/inventory/transaction-detail';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportTransaction(
    params: {
      /** requestBody */
      body?: InventoryReportInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/inventory/export-transaction';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportTransactionDetail(
    params: {
      /** requestBody */
      body?: InventoryReportInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/inventory/export-transaction-detail';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
