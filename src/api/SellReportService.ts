import {
    AccountMovePagingInputDto,
    axios,
    basePath,
    CommonResultDtoOfCashbookStatisticsOutputDto,
    getConfigs,
    IRequestConfig,
    IRequestOptions,
    PagedResultDtoOfAccountMoveDto,
    PagedResultDtoOfSellReportProductOutputDto,
    PagedResultDtoOfSellReportRevenueDetailOutputDto,
    PagedResultDtoOfSellReportRevenueOutputDto,
    SellReportProductOutputDto,
    SellReportProductPagingInputDto,
    SellReportRevenueDetailtPagingInputDto,
    SellReportRevenueOutputDto,
    SellReportRevenuePagingInputDto
} from './index.defs';

export class SellReportService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getPagingSellReportRevenue(
    params: {
      /** requestBody */
      body?: SellReportRevenuePagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<PagedResultDtoOfSellReportRevenueOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sell-report/get-paging-sell-report-revenue';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportSellReportRevenue(
    params: {
      /** requestBody */
      body?: SellReportRevenuePagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sell-report/export-sell-report-revenue';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getSaleSummary(
    params: {
      /** requestBody */
      body?: SellReportRevenueDetailtPagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<SellReportRevenueOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sell-report/get-sale-summary';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagingSellReportRevenueDetailt(
    params: {
      /** requestBody */
      body?: SellReportRevenueDetailtPagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<PagedResultDtoOfSellReportRevenueDetailOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sell-report/get-paging-sell-report-revenue-detailt';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportSellReportRevenueDetailt(
    params: {
      /** requestBody */
      body?: SellReportRevenueDetailtPagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sell-report/export-sell-report-revenue-detailt';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getSummarySellProduct(
    params: {
      /** requestBody */
      body?: SellReportProductPagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<SellReportProductOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sell-report/get-summary-sell-product';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagingSellProduct(
    params: {
      /** requestBody */
      body?: SellReportProductPagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<PagedResultDtoOfSellReportProductOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sell-report/get-paging-sell-product';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportSellProduct(
    params: {
      /** requestBody */
      body?: SellReportProductPagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sell-report/export-sell-product';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getAccountMovePaging(
    params: {
      /** requestBody */
      body?: AccountMovePagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<PagedResultDtoOfAccountMoveDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sell-report/get-account-move-paging';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getAccountMoveSummary(
    params: {
      /** requestBody */
      body?: AccountMovePagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoOfCashbookStatisticsOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sell-report/get-account-move-summary';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportAccountMove(
    params: {
      /** requestBody */
      body?: AccountMovePagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sell-report/export-account-move';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
