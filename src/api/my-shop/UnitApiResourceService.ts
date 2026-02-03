import {
  UnitListImportDto,
  CommonResultDtoBoolean,
  UnitImportDto,
  TplFileInfo,
  TemplatePrinterEnum,
  UnitDto,
  CommonResultDtoUnitDto,
  RemoveEntityInputDto,
  IsActiveShopUnitInputDto,
  CommonResultDtoUnitImportResponseDto,
  UnitImportResponseDto,
  BasePagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoUnitDto,
  CounterByIsActiveStatusDto,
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

export class UnitApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static validateImport(
    params: {
      /** requestBody */
      body?: UnitListImportDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<UnitImportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/validate-import';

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
      body?: UnitDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoUnitDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/update';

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
  ): Promise<CommonResultDtoUnitDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/removeByPublishViewId';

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
  ): Promise<CommonResultDtoUnitDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static inactive(
    params: {
      /** requestBody */
      body?: IsActiveShopUnitInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/inactive';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static import(
    params: {
      /** requestBody */
      body?: UnitDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoUnitImportResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/import';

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
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoUnitDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getCount(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CounterByIsActiveStatusDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/get-count';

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
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/export-paged-result';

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
      body?: UnitDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoUnitDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/create';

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
      body?: UnitDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoUnitDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static active(
    params: {
      /** requestBody */
      body?: IsActiveShopUnitInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/active';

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
  ): Promise<UnitDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/get-by-id/{id}';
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
  ): Promise<CommonResultDtoUnitDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static downloadTemplateExcel(options: IRequestOptions = {}): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/master-data/unit/download-template-excel';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
