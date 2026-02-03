import {
  CommonResultDtoDetailedCaseImportOutputDto,
  DetailedCaseImportOutputDto,
  DetailedCaseImportDto,
  GenderEnum,
  AddressDto,
  SampleResultEnum,
  GeoJsonPoint,
  EnumDetailedCaseImportDtoStatus,
  DetailedCaseDto,
  EnumDetailedCaseDtoCaseType,
  EnumDetailedCaseDtoStatus,
  CommonResultDtoDetailedCaseDto,
  DengueCaseVerifyInfoDto,
  EnumDengueCaseVerifyInfoDtoStatus,
  CommonResultDtoListDetailedCaseImportDto,
  DetailCasePagingInputDto,
  DateRangeDto,
  ExportPagedInput,
  DateRangeDateTime,
  EnumDetailCasePagingInputDtoCaseType,
  BasePagedResultDtoDetailCasePageViewDto,
  DetailCasePageViewDto,
  EnumDetailCasePageViewDtoStatus,
  DetailCaseViewDto,
  EnumDetailCaseViewDtoCaseType,
  EnumDetailCaseViewDtoStatus,
  DetailCaseProperties,
  AddressStand,
  CommonResultDtoDetailCaseViewDto,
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

export class DetailCaseApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static validateImportExcel(
    params: {
      /**  */
      type: number;
      /**  */
      file: any;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoDetailedCaseImportOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/detail-case/validate-import-excel';

      const configs: IRequestConfig = getConfigs('post', 'multipart/form-data', url, options);
      configs.params = { type: params['type'] };

      let data = null;
      data = new FormData();
      if (params['file']) {
        if (Object.prototype.toString.call(params['file']) === '[object Array]') {
          for (const item of params['file']) {
            data.append('file', item as any);
          }
        } else {
          data.append('file', params['file'] as any);
        }
      }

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
      body?: DetailedCaseDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoDetailedCaseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/detail-case/update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static updateVerifyInfo(
    params: {
      /**  */
      id: string;
      /** requestBody */
      body?: DengueCaseVerifyInfoDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/detail-case/update-verify-info/{id}';
      url = url.replace('{id}', params['id'] + '');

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
  ): Promise<CommonResultDtoDetailedCaseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/detail-case/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static importExcel(
    params: {
      /** requestBody */
      body?: DetailedCaseImportDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoListDetailedCaseImportDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/detail-case/import-excel';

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
      body?: DetailCasePagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoDetailCasePageViewDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/detail-case/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportExcel(
    params: {
      /** requestBody */
      body?: DetailCasePagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/detail-case/export-excel';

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
      body?: DetailedCaseDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoDetailedCaseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/detail-case/create';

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
      body?: DetailedCaseDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoDetailedCaseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/detail-case/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static verifyInfo(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/detail-case/verify-info/{id}';
      url = url.replace('{id}', params['id'] + '');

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
  ): Promise<DetailCaseViewDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/detail-case/get-by-id/{id}';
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
  ): Promise<CommonResultDtoDetailCaseViewDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/dengue-case/detail-case/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
