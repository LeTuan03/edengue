import {
  ShopTemplatePrinterDto,
  TemplatePrinterEnum,
  TplFileInfo,
  BasePagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  BasePagedResultDtoTemplatePrinterGroupDto,
  TemplatePrinterGroupDto,
  TemplatePrinterDto,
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

export class TemplatePrinterApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static uploadFileTemplatePrint(
    params: {
      /**  */
      file: any;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/template-printer/upload-file-template-print';

      const configs: IRequestConfig = getConfigs('post', 'multipart/form-data', url, options);

      let data = null;
      data = new FormData();
      if (params['file']) {
        if (Object.prototype.toString.call(params['file']) === '[object Array]') {
          for (const item of params['file']) {
            data.append('file', item as any);
          }
        } else {
          data.append('file', params['file'] as any);
        }
      }

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static setDefault(
    params: {
      /** requestBody */
      body?: ShopTemplatePrinterDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/template-printer/set-default';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getListPaging(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoTemplatePrinterGroupDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/template-printer/get-list-paging';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static delete(
    params: {
      /**  */
      id: number;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/template-printer/delete/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static cruTemplate(
    params: {
      /** requestBody */
      body?: TemplatePrinterDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<TemplatePrinterDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/template-printer/cru-template';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static changeActive(
    params: {
      /**  */
      id: number;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/template-printer/change-active/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static alowShopChangeTplPrinter(
    params: {
      /**  */
      enumId: TemplatePrinterEnum;
      /**  */
      alow?: boolean;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/template-printer/alow-shop-change-tpl-printer/{enumId}';
      url = url.replace('{enumId}', params['enumId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);
      configs.params = { alow: params['alow'] };

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getTemplatePrinter(
    params: {
      /**  */
      id: number;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/template-printer/get-template-printer/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getFileTemplatePrint(
    params: {
      /**  */
      documentId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/template-printer/get-file-template-print/{documentId}';
      url = url.replace('{documentId}', params['documentId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getCombobox(
    params: {
      /**  */
      templatePrintEnumId: TemplatePrinterEnum;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/template-printer/get-combobox/{templatePrintEnumId}';
      url = url.replace('{templatePrintEnumId}', params['templatePrintEnumId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static downloadDocumentFile(
    params: {
      /**  */
      documentId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/template-printer/download-document-file/{documentId}';
      url = url.replace('{documentId}', params['documentId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static downloadDefaultSystemFile(
    params: {
      /**  */
      enumId: TemplatePrinterEnum;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/template-printer/download-default-system-file/{enumId}';
      url = url.replace('{enumId}', params['enumId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static downloadDefaultSystemFilePdf(
    params: {
      /**  */
      enumId: TemplatePrinterEnum;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/template-printer/download-default-system-file-pdf/{enumId}';
      url = url.replace('{enumId}', params['enumId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
