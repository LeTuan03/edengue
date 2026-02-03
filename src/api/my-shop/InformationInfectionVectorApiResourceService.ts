import {
  InformationInputPagedDto,
  TypeFilterDashboardEnum,
  InformationMonthInfectionChartDto,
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

export class InformationInfectionVectorApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getMonthChart(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<InformationMonthInfectionChartDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/infection-vector/information/get-month-chart';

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
      let url = basePath + '/api/infection-vector/information/get-digital-map';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getDigitalMapLarvae(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<InformationDigitalMapDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/infection-vector/information/get-digital-map-larvae';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
