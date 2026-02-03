import {
  ReportCaseSummaryDto,
  EnumReportCaseSummaryDtoLevel,
  TypeReportEnum,
  StatusReportEnum,
  ReportCaseDetailDto,
  EnumReportCaseDetailDtoType,
  GeoJsonPoint,
  AggregateCaseProperties,
  AddressStand,
  EnumReportCaseDetailDtoLevel,
  ReportCaseDetailTotalDto,
  CommonResultDtoReportCaseSummaryDto,
  ReportPagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  EnumReportPagedInputDtoLevel,
  BasePagedResultDtoReportPagedViewDto,
  ReportPagedViewDto,
  LarvaeCampaignTypeEnum,
  CommonResultDtoBasePagedResultDtoReportPagedViewDto,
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

export class ReportCaseSummaryApiResourceMobileService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static updateMobile(
    params: {
      /** requestBody */
      body?: ReportCaseSummaryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-case-summary/update-mobile';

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
  ): Promise<CommonResultDtoReportCaseSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-case-summary/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPaged(
    params: {
      /** requestBody */
      body?: ReportPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoReportPagedViewDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-case-summary/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPagedMobile(
    params: {
      /** requestBody */
      body?: ReportPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBasePagedResultDtoReportPagedViewDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-case-summary/get-paged-mobile';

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
      body?: ReportCaseSummaryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportCaseSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-case-summary/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static createMobile(
    params: {
      /** requestBody */
      body?: ReportCaseSummaryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportCaseSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-case-summary/create-mobile';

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
  ): Promise<ReportCaseSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-case-summary/get-by-id/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getByIdMobile(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportCaseSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-case-summary/get-by-id-mobile/{id}';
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
  ): Promise<CommonResultDtoReportCaseSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-case-summary/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getByCommuneIdMobile(options: IRequestOptions = {}): Promise<CommonResultDtoReportCaseSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-case-summary/get-by-commune-id-mobile';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
