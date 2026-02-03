import {
    axios,
    basePath,
    getConfigs,
    InventoryLineSyncResponseDto,
    IRequestConfig,
    IRequestOptions,
    PartnerSyncDataDto,
    ProductPriceListSyncDataDto,
    ProductSyncDataDto,
    SyncDataRequestInputDto
} from './index.defs';

export class SyncClientDatabaseService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getSyncProduct(
    params: {
      /** requestBody */
      body?: SyncDataRequestInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<ProductSyncDataDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sync-client-database/get-sync-product';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getSyncInventoryLine(
    params: {
      /** requestBody */
      body?: SyncDataRequestInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<InventoryLineSyncResponseDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sync-client-database/get-sync-inventory-line';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getSyncPartners(
    params: {
      /** requestBody */
      body?: SyncDataRequestInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<PartnerSyncDataDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sync-client-database/get-sync-partners';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getSyncProductPrice(
    params: {
      /** requestBody */
      body?: SyncDataRequestInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<ProductPriceListSyncDataDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sync-client-database/get-sync-product-price';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPrmQuery(
    params: {
      /**  */
      lastModificationTime?: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/sync-client-database/get-prm-query';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
      configs.params = { lastModificationTime: params['lastModificationTime'] };

      axios(configs, resolve, reject);
    });
  }
}
