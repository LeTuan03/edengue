import {
  BasePagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  CommonResultDtoCustomerRevenueReportResponseDto,
  CustomerRevenueReportResponseDto,
  CustomerRevenueReportDto,
  CommonResultDtoCustomerRevenueReportDetailResponseDto,
  CustomerRevenueReportDetailResponseDto,
  CustomerRevenueReportDetailDto,
  CustomerRevenueReportDetailChildrenDto,
  CommonResultDtoCustomerDebtReportResponseDto,
  CustomerDebtReportResponseDto,
  CustomerDebtReportDto,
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

export class CustomerReportApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getPagingCustomerRevenueReport(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCustomerRevenueReportResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/customer/get-paging-customer-revenue-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagingCustomerRevenueReportDetail(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCustomerRevenueReportDetailResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/customer/get-paging-customer-revenue-report-detail';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagingCustomerDebtReport(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCustomerDebtReportResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/customer/get-paging-customer-debt-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportCustomerRevenueReport(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/customer/export-customer-revenue-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportCustomerRevenueReportDetail(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/customer/export-customer-revenue-report-detail';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportCustomerDebtReport(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/customer/export-customer-debt-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
