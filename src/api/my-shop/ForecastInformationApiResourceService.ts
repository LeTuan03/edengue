import {
  InformationInputPagedDto,
  TypeFilterDashboardEnum,
  WeatherDataDaily,
  DistrictData,
  WeatherData,
  ForecastInformationDigitalMapDto,
  FeatureDto,
  EnumFeatureDtoType,
  GeoJsonPoint,
  GeoJsonMultiPolygon,
  GeoJsonPolygon,
  Point,
  GeoJsonLineString,
  FeatureProperties,
  AddressStand,
  DistrictForecast,
  Prediction,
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

export class ForecastInformationApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getWeatherDaily(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<WeatherDataDaily> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/early-forecast-information/get-weather-daily';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getRiskForecast(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<ForecastInformationDigitalMapDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/early-forecast-information/get-risk-forecast';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
