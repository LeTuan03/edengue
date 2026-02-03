import {
  DetailedCaseDto,
  GenderEnum,
  AddressDto,
  GeoJsonPoint,
  CommonResultDtoDetailedCaseDto,
  DetailCasePagingInputDto,
  DateRangeDto,
  ExportPagedInput,
  DateRangeDateTime,
  BasePagedResultDtoDetailCaseViewDto,
  DetailCaseViewDto,
  EnumDetailCaseViewDtoStatus,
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

export class AggregateOutbreakStoreApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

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
  static getPaged(
      params: {
        body?: DetailCasePagingInputDto;
      } = {} as any,
      options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoDetailCaseViewDto> {
    return new Promise((resolve) => {
      const mockData = {
        totalCount: 5,
        items: [
          {
            id: 1,
            text1: 'Cần Giuộc',
            text2: 0,
            text3: 0,
            text4: 0,
            text5: 0,
            text6: '',
          },
          {
            id: 2,
            text1: 'Tân Thạnh',
            text2: 0,
            text3: 0,
            text4: 0,
            text5: 0,
            text6: '',
          },
          {
            id: 3,
            text1: 'Thủ Thừa',
            text2: 0,
            text3: 0,
            text4: 0,
            text5: 0,
            text6: '',
          },
          {
            id: 4,
            text1: 'Mộc Hóa',
            text2: 0,
            text3: 0,
            text4: 0,
            text5: 0,
            text6: '',
          },
          {
            id: 5,
            text1: 'Bến Lức',
            text2: 0,
            text3: 0,
            text4: 0,
            text5: 0,
            text6: '',
          },
        ],
      };

      setTimeout(() => resolve(mockData), 500);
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
