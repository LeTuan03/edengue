import {
    axios,
    basePath,
    getConfigs,
    IRequestConfig,
    IRequestOptions,
    PagedResultDtoOfSupplierProductReportDto,
    PagingReportDto,
    SupplierProductReportDto
} from './index.defs';

export class SupplierReportService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getPagedSupplierImportReport(
    params: {
      /** requestBody */
      body?: PagingReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<PagedResultDtoOfSupplierProductReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/supplier-report/get-paged-supplier-import-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportSupplierImportReport(
    params: {
      /** requestBody */
      body?: PagingReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/supplier-report/export-supplier-import-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getSumarySupplierImport(
    params: {
      /** requestBody */
      body?: PagingReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<SupplierProductReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/supplier-report/get-sumary-supplier-import';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagedSupplierProductReport(
    params: {
      /** requestBody */
      body?: PagingReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<PagedResultDtoOfSupplierProductReportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/supplier-report/get-paged-supplier-product-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportSupplierProductReport(
    params: {
      /** requestBody */
      body?: PagingReportDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/supplier-report/export-supplier-product-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
