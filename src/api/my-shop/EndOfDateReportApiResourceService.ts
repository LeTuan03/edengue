import {
  EndOfDateInputDto,
  DateRangeDto,
  ExportPagedInput,
  CommonResultDtoSellRevenueReportResponseDto,
  SellRevenueReportResponseDto,
  SellReportRevenueOutputDto,
  CommonResultDtoSellProductReportResponseDto,
  SellProductReportResponseDto,
  SellReportProductOutputDto,
  SellReportAccountMoveInputDto,
  AccountMoveTypeEnum,
  ReasonTypeEnum,
  PaymentMethodEnum,
  CommonResultDtoSellReportAccountMoveResponseDto,
  SellReportAccountMoveResponseDto,
  SellReportAccountMoveOutputDto,
  PartnerTypeEnum,
  ComboOptionDto,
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

export class EndOfDateReportApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getPagingSellRevenueReport(
    params: {
      /** requestBody */
      body?: EndOfDateInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoSellRevenueReportResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/end-of-date/get-paging-sell-revenue-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagingSellProductReport(
    params: {
      /** requestBody */
      body?: EndOfDateInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoSellProductReportResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/end-of-date/get-paging-sell-product-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagingSellIncomeReport(
    params: {
      /** requestBody */
      body?: SellReportAccountMoveInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoSellReportAccountMoveResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/end-of-date/get-paging-sell-income-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportSellRevenueReport(
    params: {
      /** requestBody */
      body?: EndOfDateInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/end-of-date/export-sell-revenue-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportSellProductReport(
    params: {
      /** requestBody */
      body?: EndOfDateInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/end-of-date/export-sell-product-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportSellIncomeReport(
    params: {
      /** requestBody */
      body?: SellReportAccountMoveInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/end-of-date/export-sell-income-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getHrmEmployeeComboOptions(options: IRequestOptions = {}): Promise<ComboOptionDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/report/end-of-date/get-hrm-employee-combo-options';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
