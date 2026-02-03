import {
    axios,
    basePath,
    CustomerDebtReportDto,
    CustomerRevenueReportDto,
    getConfigs,
    IRequestConfig,
    IRequestOptions,
    PagedResultDtoOfCustomerDebtReportDto,
    PagedResultDtoOfCustomerRevenueReportDetailDto,
    PagedResultDtoOfCustomerRevenueReportDto,
    PagingCustomerRevenueReportDto
} from './index.defs';

export class CustomerReportService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getPagedCustomerRevenue(
    params: {
      /** requestBody */
      body?: PagingCustomerRevenueReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<PagedResultDtoOfCustomerRevenueReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-report/get-paged-customer-revenue';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportCustomerReportRevenue(
    params: {
      /** requestBody */
      body?: PagingCustomerRevenueReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-report/export-customer-report-revenue';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagedCustomerRevenueDetail(
    params: {
      /** requestBody */
      body?: PagingCustomerRevenueReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<PagedResultDtoOfCustomerRevenueReportDetailDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-report/get-paged-customer-revenue-detail';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportCustomerReportRevenueDetail(
    params: {
      /** requestBody */
      body?: PagingCustomerRevenueReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-report/export-customer-report-revenue-detail';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getSumaryCustomerRevenue(
    params: {
      /** requestBody */
      body?: PagingCustomerRevenueReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CustomerRevenueReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-report/get-sumary-customer-revenue';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagedCustomerDebt(
    params: {
      /** requestBody */
      body?: PagingCustomerRevenueReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<PagedResultDtoOfCustomerDebtReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-report/get-paged-customer-debt';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportCustomerReportDebt(
    params: {
      /** requestBody */
      body?: PagingCustomerRevenueReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-report/export-customer-report-debt';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getSumaryCustomerDebt(
    params: {
      /** requestBody */
      body?: PagingCustomerRevenueReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CustomerDebtReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/customer-report/get-sumary-customer-debt';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
