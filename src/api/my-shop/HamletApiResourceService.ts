import {
  HamletDto,
  GeoJsonPoint,
  CommonResultDtoHamletDto,
  CommonResultDtoBoolean,
  CommonResultDtoObject,
  HamletPagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  CommonResultDtoString,
  BasePagedResultDtoObject,
  ComboOptionDto,
  CommonResultDtoListComboOptionDto,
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

export class HamletApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: HamletDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoHamletDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static syncHamlet(options: IRequestOptions = {}): Promise<CommonResultDtoBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/sync_hamlet';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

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
  ): Promise<CommonResultDtoObject> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static removeByCondition(
    params: {
      /** requestBody */
      body?: HamletPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoString> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/remove-by-condition';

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
      body?: HamletPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoObject> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getLstByCommuneId(
    params: {
      /**  */
      communeId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<HamletDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/get-lst-by-communeId/{communeId}';
      url = url.replace('{communeId}', params['communeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportExcelReport(
    params: {
      /** requestBody */
      body?: HamletPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/export-excel-report';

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
      body?: HamletDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoHamletDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/create';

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
      body?: HamletDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoObject> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static updateHamletNameByFullName(options: IRequestOptions = {}): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/update-hamlet-name-by-full-name';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static updateHamletNameAllReport(options: IRequestOptions = {}): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/update-hamlet-name-all-report';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getComboOptions(
    params: {
      /**  */
      code: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<ComboOptionDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/get-combo-options/{code}';
      url = url.replace('{code}', params['code'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getComboOptionsMobile(
    params: {
      /**  */
      code: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoListComboOptionDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/get-combo-options-mobile/{code}';
      url = url.replace('{code}', params['code'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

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
  ): Promise<HamletDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/get-by-id/{id}';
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
  ): Promise<CommonResultDtoObject> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/hamlet/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
