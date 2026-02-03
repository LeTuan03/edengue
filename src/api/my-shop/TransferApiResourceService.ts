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
  MoveStockRejectTransferDto,
  PrintStockMoveDto,
  ImportMoveStockInputDto,
  CommonResultDtoListImportMoveStockDataExcelDto,
  ImportMoveStockDataExcelDto,
  ProductUnitSyncDto,
  ProductStockDtoInputDto,
  MoveStockPageInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoMoveStockItemPageDto,
  MoveStockItemPageDto,
  MoveStatusCountDto,
  MoveStockCancelDto,
  MoveStockAcceptTransferDto,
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

export class TransferApiResourceService {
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
      let url = basePath + '/api/pos/move-stock/transfer/update';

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
      let url = basePath + '/api/pos/move-stock/transfer/remove';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static rejectMove(
    params: {
      /** requestBody */
      body?: MoveStockRejectTransferDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCreateOrUpdateMoveStockOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/transfer/reject-move';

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
      let url = basePath + '/api/pos/move-stock/transfer/print';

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
      let url = basePath + '/api/pos/move-stock/transfer/import-excel';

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
      let url = basePath + '/api/pos/move-stock/transfer/get-product-stock';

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
      let url = basePath + '/api/pos/move-stock/transfer/get-paged';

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
      let url = basePath + '/api/pos/move-stock/transfer/get-count';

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
      let url = basePath + '/api/pos/move-stock/transfer/export-excel';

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
      let url = basePath + '/api/pos/move-stock/transfer/export-excel-detail';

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
      let url = basePath + '/api/pos/move-stock/transfer/create';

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
      let url = basePath + '/api/pos/move-stock/transfer/cancel';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static acceptMove(
    params: {
      /** requestBody */
      body?: MoveStockAcceptTransferDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoCreateOrUpdateMoveStockOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/transfer/accept-move';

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
      let url = basePath + '/api/pos/move-stock/transfer/template-excel';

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
      publishViewId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<MoveStockDetailByIdDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/move-stock/transfer/get-by-id/{publishViewId}';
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
      let url = basePath + '/api/pos/move-stock/transfer/clone-by-id/{publishViewId}';
      url = url.replace('{publishViewId}', params['publishViewId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
