import {
  OutbreakVerifyInfoDto,
  StatusVerifyOutbreakEnum,
  StatusOutbreakEnum,
  CommonResultDtoOutbreakEntity,
  OutbreakEntity,
  EnumOutbreakEntityType,
  GeoJsonPoint,
  VerifyOutbreakInfo,
  LarvaeEradicationActivities,
  ChemicalSprayingActivities,
  LarvaeSurveyResults,
  ChemicalSprayingSurveyResult,
  FileNameAndTokenDto,
  CommonResultDtoOutbreakDto,
  OutbreakDto,
  OutbreakPageInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoOutbreakPagedOutputDto,
  OutbreakPagedOutputDto,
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

export class OutbreakApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static updateVerifyInfo(
    params: {
      /**  */
      id: string;
      /** requestBody */
      body?: OutbreakVerifyInfoDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/outbreak/update-verify-info/{id}';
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
  static updateHandleOutbreak(
    params: {
      /**  */
      id: string;
      /**  */
      status: StatusOutbreakEnum;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoOutbreakEntity> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/outbreak/update-handle-outbreak/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);
      configs.params = { status: params['status'] };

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
  ): Promise<CommonResultDtoOutbreakDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/outbreak/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPaged(
    params: {
      /** requestBody */
      body?: OutbreakPageInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoOutbreakPagedOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/outbreak/get-paged';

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
      body?: OutbreakPageInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/outbreak/export-excel';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static downloadFile(
    params: {
      /** requestBody */
      body?: FileNameAndTokenDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/outbreak/download-file';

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
      body?: OutbreakDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoOutbreakDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/outbreak/create-or-update';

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
      let url = basePath + '/api/outbreak/verify-info/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static printReport(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/outbreak/print-report/{id}';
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
  ): Promise<OutbreakDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/outbreak/get-by-id/{id}';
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
  ): Promise<CommonResultDtoOutbreakDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/outbreak/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
