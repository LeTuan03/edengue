import {
  InterventionInputDto,
  InterventionOutputDto,
  BoundaryGeometryDto,
  ForecastIndicator,
  InterventionCommuneInputDto,
  InterventionCommuneOutputDto,
  InterventionCommuneProperties,
  RiskInputDto,
  RickMapOutputDto,
  RickMapProperties,
  AddressStand,
  Forecast,
  RiskInputHistoryDto,
  CasesInputDto,
  InformationInputPagedDto,
  TypeFilterDashboardEnum,
  ForecastAddressFeature,
  ForecastAddressProperties,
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

export class ForecastInformationV2ApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static interventionDistricts(
    params: {
      /** requestBody */
      body?: InterventionInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<InterventionOutputDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/early-forecast-information-v2/intervention-districts';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static interventionCommunes(
    params: {
      /** requestBody */
      body?: InterventionCommuneInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<InterventionCommuneOutputDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/early-forecast-information-v2/intervention-communes';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static forecastSelect(
    params: {
      /** requestBody */
      body?: RiskInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<RickMapOutputDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/early-forecast-information-v2/forecast-select';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static forecastHistory(
    params: {
      /** requestBody */
      body?: RiskInputHistoryDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/early-forecast-information-v2/forecast-history';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static casesSelect(
    params: {
      /** requestBody */
      body?: CasesInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/early-forecast-information-v2/cases-select';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static casesMonthly(
    params: {
      /** requestBody */
      body?: CasesInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/early-forecast-information-v2/cases-monthly';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static casesIncidence(
    params: {
      /** requestBody */
      body?: CasesInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/early-forecast-information-v2/cases-incidence';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static districts(
    params: {
      /** requestBody */
      body?: InformationInputPagedDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<ForecastAddressFeature[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/early-forecast-information-v2/boundary/districts';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
