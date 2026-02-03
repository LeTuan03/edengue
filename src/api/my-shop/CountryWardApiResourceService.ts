import {
  CountryWardListImportDto,
  CommonResultDtoBoolean,
  CountryWardImportDto,
  TplFileInfo,
  TemplatePrinterEnum,
  CountryWardDto,
  CommonResultDtoCountryWardDto,
  RemoveEntityInputDto,
  CommonResultDtoCountryWardImportResponseDto,
  CountryWardImportResponseDto,
  CountryWardPageInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoCountryWardDto,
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

export class CountryWardApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static validateImport(
    params: {
      /** requestBody */
      body?: CountryWardListImportDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CountryWardImportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-ward/validate-import';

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
      body?: CountryWardDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCountryWardDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-ward/update';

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
  ): Promise<CommonResultDtoCountryWardDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-ward/removeByPublishViewId';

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
  ): Promise<CommonResultDtoCountryWardDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-ward/remove/{removeId}';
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
      body?: CountryWardDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCountryWardImportResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-ward/import';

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
      body?: CountryWardPageInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoCountryWardDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-ward/get-paged';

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
      body?: CountryWardPageInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-ward/export-paged-result';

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
      body?: CountryWardDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCountryWardDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-ward/create';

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
      body?: CountryWardDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCountryWardDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-ward/create-or-update';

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
  ): Promise<CountryWardDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-ward/get-by-id/{id}';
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
  ): Promise<CommonResultDtoCountryWardDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/country-ward/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
