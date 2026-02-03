import {
  InformationInputPagedDto,
  TypeFilterDashboardEnum,
  InformationWeekChartDto,
  InformationMonthChartDto,
  InformationDigitalMapDto,
  FeatureDto,
  EnumFeatureDtoType,
  GeoJsonPoint,
  GeoJsonMultiPolygon,
  GeoJsonPolygon,
  Point,
  GeoJsonLineString,
  FeatureProperties,
  AddressStand,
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

export class InformationOfCaseApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getWeekChart(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<InformationWeekChartDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/information-of-case/get-week-chart';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getMonthChart(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<InformationMonthChartDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/information-of-case/get-month-chart';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getDigitalMap(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<InformationDigitalMapDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/information-of-case/get-digital-map';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getDigitalMapDetailCase(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<InformationDigitalMapDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/information-of-case/get-digital-map-detail-case';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
