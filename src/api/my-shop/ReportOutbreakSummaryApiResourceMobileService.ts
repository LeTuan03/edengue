import {
  ReportOutbreakSummaryDto,
  EnumReportOutbreakSummaryDtoLevel,
  TypeReportEnum,
  StatusReportEnum,
  ReportOutbreakDetailDto,
  GeoJsonPoint,
  AggregateCaseProperties,
  AddressStand,
  EnumReportOutbreakDetailDtoLevel,
  ReportOutbreakDetailSummaryDto,
  CommonResultDtoReportOutbreakSummaryDto,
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

export class ReportOutbreakSummaryApiResourceMobileService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static updateMobile(
    params: {
      /** requestBody */
      body?: ReportOutbreakSummaryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-outbreak-summary/update-mobile';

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
  ): Promise<CommonResultDtoReportOutbreakSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-outbreak-summary/remove/{removeId}';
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
      let url = basePath + '/api/mobile/dengue-case/report-outbreak-summary/get-paged';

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
      let url = basePath + '/api/mobile/dengue-case/report-outbreak-summary/get-paged-mobile';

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
      body?: ReportOutbreakSummaryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportOutbreakSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-outbreak-summary/create-or-update';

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
      body?: ReportOutbreakSummaryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoReportOutbreakSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-outbreak-summary/create-mobile';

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
  ): Promise<ReportOutbreakSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-outbreak-summary/get-by-id/{id}';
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
  ): Promise<CommonResultDtoReportOutbreakSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-outbreak-summary/get-by-id-mobile/{id}';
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
  ): Promise<CommonResultDtoReportOutbreakSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-outbreak-summary/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getByCommuneIdMobile(options: IRequestOptions = {}): Promise<CommonResultDtoReportOutbreakSummaryDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/dengue-case/report-outbreak-summary/get-by-commune-id-mobile';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
