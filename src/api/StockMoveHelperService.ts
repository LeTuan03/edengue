import {
    axios,
    basePath,
    getConfigs,
    GetReturnMoveQuery,
    IRequestConfig,
    IRequestOptions,
    PrintStockMoveDto,
    ReturnMoveStockDto,
    StockMoveItemShortDto
} from './index.defs';

export class StockMoveHelperService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getMoveItemShort(
    params: {
      /**  */
      hashMoveId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<StockMoveItemShortDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/stock-move-helper/get-move-item-short/{hashMoveId}';
      url = url.replace('{hashMoveId}', params['hashMoveId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getReturnMove(
    params: {
      /** requestBody */
      body?: GetReturnMoveQuery;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<ReturnMoveStockDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/stock-move-helper/get-return-move';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static print(
    params: {
      /** requestBody */
      body?: PrintStockMoveDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/stock-move-helper/print';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
