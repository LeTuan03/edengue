import {
  CreateOrUpdateMoveStockDto,
  MoveStockDto,
  MoveTypeEnum,
  MoveStatusEnum,
  PaymentMethodEnum,
  MoveStockDetailDto,
  ProductStockViewDto,
  ProductUnitDto,
  ProductStockLotNumberDto,
  ProductUnitQtyInventoryDto,
  CommonResultDtoCreateOrUpdateMoveStockOutputDto,
  CreateOrUpdateMoveStockOutputDto,
  RemoveEntityInputDto,
  ImportMoveStockInputDto,
  CommonResultDtoListImportMoveStockDataExcelDto,
  ImportMoveStockDataExcelDto,
  ProductUnitSyncDto,
  MoveStockCancelDto,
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

export class MoveStockCommandApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static upsert(
    params: {
      /** requestBody */
      body?: CreateOrUpdateMoveStockDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCreateOrUpdateMoveStockOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/upsert';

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
      /** requestBody */
      body?: RemoveEntityInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCreateOrUpdateMoveStockOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/remove';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static importExcel(
    params: {
      /** requestBody */
      body?: ImportMoveStockInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoListImportMoveStockDataExcelDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-excel';

      const configs: IRequestConfig = getConfigs('post', 'multipart/form-data', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static cancel(
    params: {
      /** requestBody */
      body?: MoveStockCancelDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCreateOrUpdateMoveStockOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/cancel';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static templateExcel(
    params: {
      /**  */
      typeEnum: MoveTypeEnum;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/template-excel';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
      configs.params = { typeEnum: params['typeEnum'] };

      axios(configs, resolve, reject);
    });
  }
}
