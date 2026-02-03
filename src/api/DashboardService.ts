import {
    axios,
    basePath,
    CHANEL_SALE,
    CommonResultDtoOfCustomerComparisonDto,
    CommonResultDtoOfListOfDataWarningProductStatusDto,
    CommonResultDtoOfListOfProductHotSaleDto,
    CommonResultDtoOfRevenueComparisonDto,
    CommonResultDtoOfRevenueDataByChanelDto,
    CommonResultDtoOfRevenueDataInMonthDto,
    CommonResultDtoOfSaleInvoiceComparisonDto,
    CommonResultDtoOfWarningExpiryProductDto,
    getConfigs,
    IRequestConfig,
    IRequestOptions,
    ProductInventoryStatus
} from './index.defs';

export class DashboardService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getRevenueByDays(options: IRequestOptions = {}): Promise<CommonResultDtoOfRevenueComparisonDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/dashboard/get-revenue-by-days';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getSaleInvoiceByDays(options: IRequestOptions = {}): Promise<CommonResultDtoOfSaleInvoiceComparisonDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/dashboard/get-sale-invoice-by-days';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getCustomerTotalPurchase(options: IRequestOptions = {}): Promise<CommonResultDtoOfCustomerComparisonDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/dashboard/get-customer-total-purchase';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getDataRevenueInMonth(options: IRequestOptions = {}): Promise<CommonResultDtoOfRevenueDataInMonthDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/dashboard/get-data-revenue-in-month';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getDataRevenueByChanel(
    params: {
      /**  */
      channel?: CHANEL_SALE;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoOfRevenueDataByChanelDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/dashboard/get-data-revenue-by-chanel';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
      configs.params = { channel: params['channel'] };

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getTopProductHotSale(
    params: {
      /**  */
      filterDays?: number;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoOfListOfProductHotSaleDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/dashboard/get-top-product-hot-sale';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
      configs.params = { filterDays: params['filterDays'] };

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getWarningExpiryProduct(options: IRequestOptions = {}): Promise<CommonResultDtoOfWarningExpiryProductDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/dashboard/get-warning-expiry-product';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getListStatusProductInInventory(
    params: {
      /**  */
      listType?: ProductInventoryStatus;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoOfListOfDataWarningProductStatusDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/dashboard/get-list-status-product-in-inventory';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
      configs.params = { listType: params['listType'] };

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportListStatusProductInInventory(
    params: {
      /**  */
      listType?: ProductInventoryStatus;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/dashboard/export-list-status-product-in-inventory';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);
      configs.params = { listType: params['listType'] };

      axios(configs, resolve, reject);
    });
  }
}
