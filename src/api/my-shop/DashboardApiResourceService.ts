import {
  InformationInputPagedDto,
  TypeFilterDashboardEnum,
  VectorByYearDashboardChartDto,
  VectorByMonthDashboardChartDto,
  InformationCardDashboardDto,
  CasebyMonthDashboardChartDto,
  OutbreakDashboardChartDto,
  EpidemicDashboardChartData,
  CaseDashboardChartDto,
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

export class DashboardApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static vectorByYear(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<VectorByYearDashboardChartDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dashboard/vector_by_year';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static vectorByMonth(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<VectorByMonthDashboardChartDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dashboard/vector_by_month';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getInformationCard(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<InformationCardDashboardDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dashboard/get-information-card';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static caseByMonth(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CasebyMonthDashboardChartDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dashboard/case_by_month';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static aggregateOutbreakByRegion(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<OutbreakDashboardChartDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dashboard/aggregate_outbreak_by_region';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static aggregateEpidemicByRegion(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<EpidemicDashboardChartData[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dashboard/aggregate_epidemic_by_region';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static aggregateCasesByRegion(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CaseDashboardChartDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dashboard/aggregate_cases_by_region';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
