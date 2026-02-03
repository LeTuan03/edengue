import {
  CountryStateListImportDto,
  CommonResultDtoBoolean,
  CountryStateImportDto,
  TplFileInfo,
  TemplatePrinterEnum,
  CountryStateDto,
  CommonResultDtoCountryStateDto,
  RemoveEntityInputDto,
  CommonResultDtoCountryStateImportResponseDto,
  CountryStateImportResponseDto,
  CountryStatePageInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoCountryStateDto,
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

export class CountryStateApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static validateImport(
    params: {
      /** requestBody */
      body?: CountryStateListImportDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CountryStateImportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-state/validate-import';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: CountryStateDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCountryStateDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-state/update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static removeByPublishViewId(
    params: {
      /** requestBody */
      body?: RemoveEntityInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCountryStateDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-state/removeByPublishViewId';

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
  ): Promise<CommonResultDtoCountryStateDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-state/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static import(
    params: {
      /** requestBody */
      body?: CountryStateDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCountryStateImportResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-state/import';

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
      body?: CountryStatePageInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoCountryStateDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-state/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportPagedResult(
    params: {
      /** requestBody */
      body?: CountryStatePageInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-state/export-paged-result';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static create(
    params: {
      /** requestBody */
      body?: CountryStateDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCountryStateDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-state/create';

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
      body?: CountryStateDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCountryStateDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-state/create-or-update';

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
  ): Promise<CountryStateDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-state/get-by-id/{id}';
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
  ): Promise<CommonResultDtoCountryStateDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-state/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
