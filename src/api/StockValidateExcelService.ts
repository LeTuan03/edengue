import {axios, basePath, ExcelProductStockMoveDto, getConfigs, IRequestConfig, IRequestOptions} from './index.defs';

export class StockValidateExcelService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static importStock(
    params: {
      /** requestBody */
      body?: ExcelProductStockMoveDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<ExcelProductStockMoveDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/stock-validate-excel/import-stock';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
