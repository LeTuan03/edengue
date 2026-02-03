import {
  CommonResultDtoNormalCurveDto,
  NormalCurveDto,
  EnumNormalCurveDtoCurveType,
  TypeReportEnum,
  NormalCurveDetail,
  NormalCurvePagingInputDto,
  DateRangeDto,
  ExportPagedInput,
  EnumNormalCurvePagingInputDtoCurveType,
  User,
  BasePagedResultDtoNormalCurvePageOutputDto,
  NormalCurvePageOutputDto,
  EnumNormalCurvePageOutputDtoCurveSource,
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

export class NormalCurveApiReSourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static remove(
    params: {
      /**  */
      removeId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoNormalCurveDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/normal-curve/remove/{removeId}';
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
      body?: NormalCurvePagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoNormalCurvePageOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/normal-curve/get-paged';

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
      body?: NormalCurveDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoNormalCurveDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/normal-curve/create-or-update';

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
  ): Promise<NormalCurveDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/normal-curve/get-by-id/{id}';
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
  ): Promise<CommonResultDtoNormalCurveDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/normal-curve/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
