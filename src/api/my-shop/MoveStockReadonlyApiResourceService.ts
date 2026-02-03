import {
  StockInventoryTransactionInputDto,
  DateRangeDto,
  ExportPagedInput,
  StockExpiryStatusEnum,
  InventoryStockStatusEnum,
  CommonResultDtoStockInventoryResponseDto,
  StockInventoryResponseDto,
  StockInventoryTotalDto,
  StockInventoryPeriodWrapperDto,
  MoveTypeEnum,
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

export class MoveStockReadonlyApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static inventory(
    params: {
      /** requestBody */
      body?: StockInventoryTransactionInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoStockInventoryResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/inventory';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportStockInventory(
    params: {
      /** requestBody */
      body?: StockInventoryTransactionInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/export-stock-inventory';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
