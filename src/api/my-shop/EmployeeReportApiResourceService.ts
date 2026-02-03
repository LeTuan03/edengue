import {
  BasePagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  CommonResultDtoEmployeeRevenueReportResponseDto,
  EmployeeRevenueReportResponseDto,
  EmployeeRevenueReportDto,
  CommonResultDtoEmployeeRevenueReportDetailResponseDto,
  EmployeeRevenueReportDetailResponseDto,
  EmployeeRevenueReportDetailDto,
  CommonResultDtoEmployeeProductReportResponseDto,
  EmployeeProductReportResponseDto,
  EmployeeProductReportDto,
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

export class EmployeeReportApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getPagingEmployeeRevenueReport(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoEmployeeRevenueReportResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/employee/get-paging-employee-revenue-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagingEmployeeRevenueDetailReport(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoEmployeeRevenueReportDetailResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/employee/get-paging-employee-revenue-detail-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagingEmployeeProductReport(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoEmployeeProductReportResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/employee/get-paging-employee-product-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportEmployeeRevenueReport(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/employee/export-employee-revenue-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportEmployeeRevenueDetailReport(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/employee/export-employee-revenue-detail-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportEmployeeProductReport(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/employee/export-employee-product-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
