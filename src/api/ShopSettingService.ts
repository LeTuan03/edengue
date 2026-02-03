import {
    axios,
    basePath,
    getConfigs,
    IRequestConfig,
    IRequestOptions,
    PagedResultDtoOfShopSettingDto,
    ShopSettingDto,
    ShopSettingPagingInputDto
} from './index.defs';

export class ShopSettingService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static getPaged(
    params: {
      /** requestBody */
      body?: ShopSettingPagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<PagedResultDtoOfShopSettingDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/shop-setting/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getAllGeneralInfoSetting(options: IRequestOptions = {}): Promise<ShopSettingDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/shop-setting/get-all-general-info-setting';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getAllInvoiceSetting(options: IRequestOptions = {}): Promise<ShopSettingDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/shop-setting/get-all-invoice-setting';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static setListValue(
    params: {
      /** requestBody */
      body?: ShopSettingDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/shop-setting/set-list-value';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static setValue(
    params: {
      /** requestBody */
      body?: ShopSettingDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/shop-setting/set-value';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
}
