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
  PrintStockMoveDto,
  BarcodeProductPrintInputDto,
  PrintBarcodeDto,
  ProductBarCodeLayoutSettingDto,
  ProductBarcodeLayoutTypeEnum,
  ImportMoveStockInputDto,
  CommonResultDtoListImportMoveStockDataExcelDto,
  ImportMoveStockDataExcelDto,
  ProductUnitSyncDto,
  ProductStockDtoInputDto,
  ProductByShopTemplateInputDto,
  MoveStockPageInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoMoveStockItemPageDto,
  MoveStockItemPageDto,
  MoveStatusCountDto,
  MoveStockCancelDto,
  MoveStockDetailByIdDto,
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

export class ImportOtherApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: CreateOrUpdateMoveStockDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCreateOrUpdateMoveStockOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/update';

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
      let url = basePath + '/api/pos/move-stock/import-other/remove';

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
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/print';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static printBarcode(
    params: {
      /** requestBody */
      body?: BarcodeProductPrintInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/print-barcode';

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
      let url = basePath + '/api/pos/move-stock/import-other/import-excel';

      const configs: IRequestConfig = getConfigs('post', 'multipart/form-data', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getProductStock(
    params: {
      /** requestBody */
      body?: ProductStockDtoInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/get-product-stock';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getProductByShopTemlate(
    params: {
      /** requestBody */
      body?: ProductByShopTemplateInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/get-product-by-shop-temlate';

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
      body?: MoveStockPageInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoMoveStockItemPageDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/get-paged';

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
      body?: MoveStockPageInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<MoveStatusCountDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/get-count';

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
      body?: MoveStockPageInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/export-excel';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportExcelDetail(
    params: {
      /** requestBody */
      body?: MoveStockPageInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/export-excel-detail';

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
      body?: CreateOrUpdateMoveStockDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCreateOrUpdateMoveStockOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/create';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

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
      let url = basePath + '/api/pos/move-stock/import-other/cancel';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static templateExcel(options: IRequestOptions = {}): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/template-excel';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getProductBarcode(
    params: {
      /**  */
      publishViewId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/get-product-barcode';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
      configs.params = { publishViewId: params['publishViewId'] };

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getById(
    params: {
      /**  */
      publishViewId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<MoveStockDetailByIdDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/get-by-id/{publishViewId}';
      url = url.replace('{publishViewId}', params['publishViewId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static cloneById(
    params: {
      /**  */
      publishViewId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<MoveStockDetailByIdDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/import-other/clone-by-id/{publishViewId}';
      url = url.replace('{publishViewId}', params['publishViewId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
