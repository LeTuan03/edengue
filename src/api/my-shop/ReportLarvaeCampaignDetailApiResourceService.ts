import {
  ReportLarvaeCampaignPagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  EnumReportLarvaeCampaignPagedInputDtoLevel,
  TypeReportEnum,
  StatusReportEnum,
  LarvaeCampaignTemplateModeEnum,
  ReportPagedInputDto,
  EnumReportPagedInputDtoLevel,
  BasePagedResultDtoReportLarvaeCampaignDetailDto,
  ReportLarvaeCampaignDetailDto,
  EnumReportLarvaeCampaignDetailDtoType,
  GeoJsonPoint,
  AggregateCaseProperties,
  AddressStand,
  LarvaeCampaignChemicalSprayingEnum,
  LevelReportLarvaeCampaignEnum,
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

export class ReportLarvaeCampaignDetailApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static printReport(
    params: {
      /** requestBody */
      body?: ReportLarvaeCampaignPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/report/print-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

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
  ): Promise<BasePagedResultDtoReportLarvaeCampaignDetailDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/report/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportExcelReport(
    params: {
      /** requestBody */
      body?: ReportLarvaeCampaignPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/larvae-campaign/report/export-excel-report';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
