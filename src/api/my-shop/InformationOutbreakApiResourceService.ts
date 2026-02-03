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

export class InformationOutbreakApiResourceService {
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
      let url = basePath + '/api/outbreak/information/get-week-chart';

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
      let url = basePath + '/api/outbreak/information/get-month-chart';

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
      let url = basePath + '/api/outbreak/information/get-digital-map';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getDigitalMapOutbreak(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<InformationDigitalMapDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/outbreak/information/get-digital-map-outbreak';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
