import {
  OutbreakVerifyInfoDto,
  StatusVerifyOutbreakEnum,
  CommonResultDtoOutbreakDto,
  OutbreakDto,
  GeoJsonPoint,
  StatusOutbreakEnum,
  VerifyOutbreakInfo,
  LarvaeEradicationActivities,
  ChemicalSprayingActivities,
  LarvaeSurveyResults,
  ChemicalSprayingSurveyResult,
  FileNameAndTokenDto,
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

export class OutbreakMobileApiResourceService {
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
      let url = basePath + '/api/mobile/outbreak/update-verify-info/{id}';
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
  ): Promise<CommonResultDtoOutbreakDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/outbreak/remove/{removeId}';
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
      let url = basePath + '/api/mobile/outbreak/get-paged';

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
      let url = basePath + '/api/mobile/outbreak/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static cancelVerifyInfo(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/mobile/outbreak/cancel-verify-info/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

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
      let url = basePath + '/api/mobile/outbreak/verify-info/{id}';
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
      let url = basePath + '/api/mobile/outbreak/get-by-id/{id}';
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
      let url = basePath + '/api/mobile/outbreak/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
