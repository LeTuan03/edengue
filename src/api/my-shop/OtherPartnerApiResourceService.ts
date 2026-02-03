import {
  RemoveEntityInputDto,
  CommonResultDtoPartnerDto,
  PartnerDto,
  GenderEnum,
  PartnerTypeEnum,
  PartnerCategoryTypeEnum,
  ValidatePartnerExcelItemDto,
  ValidPartnerErrorDto,
  CommonResultDtoPartnerImportResultDto,
  PartnerImportResultDto,
  TplFileInfo,
  TemplatePrinterEnum,
  PartnerPagingInputDto,
  DateRangeDto,
  ExportPagedInput,
  PaymentDeadlineStatus,
  BasePagedResultDtoPartnerDto,
  DebtOfPartnerInputDto,
  BasePagedResultDtoSaleInvoiceDto,
  SaleInvoiceDto,
  InvoiceStatusEnum,
  PaymentMethodEnum,
  MoveTypeEnum,
  SaleInvoiceDetailDto,
  SaleChannelTypeEnum,
  CounterByIsActiveStatusDto,
  SpendingInformationOutputDto,
  ComboOptionDto,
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

export class OtherPartnerApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static templateImportExcel(options: IRequestOptions = {}): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/template-import-excel';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static removeByPublishViewId(
    params: {
      /** requestBody */
      body?: RemoveEntityInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPartnerDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/removeByPublishViewId';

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
  ): Promise<CommonResultDtoPartnerDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static validateData(
    params: {
      /** requestBody */
      body?: ValidatePartnerExcelItemDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/import/validate-data';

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
      body?: ValidatePartnerExcelItemDto[];
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPartnerImportResultDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/import-excel';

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
      body?: PartnerPagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoPartnerDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getDebtOfPartner(
    params: {
      /** requestBody */
      body?: DebtOfPartnerInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoSaleInvoiceDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/get-debt-of-partner';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getDebtDueDate(
    params: {
      /** requestBody */
      body?: PartnerPagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoPartnerDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/get-debt-due-date';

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
      body?: PartnerPagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CounterByIsActiveStatusDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/get-count';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static exportPagedResult(
    params: {
      /** requestBody */
      body?: PartnerPagingInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/export-paged-result';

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
      body?: PartnerDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPartnerDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static changeStatus(
    params: {
      /**  */
      publishViewId: string;
      /**  */
      status: boolean;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/change-status/{publishViewId}';
      url = url.replace('{publishViewId}', params['publishViewId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);
      configs.params = { status: params['status'] };

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getSpendingInformation(
    params: {
      /**  */
      partnerPublicId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<SpendingInformationOutputDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/get-spending-information/{partnerPublicId}';
      url = url.replace('{partnerPublicId}', params['partnerPublicId'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getGroupsByPartner(
    params: {
      /**  */
      partnerId: number;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<string[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/get-groups-by-partner';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
      configs.params = { partnerId: params['partnerId'] };

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getComboOptions(
    params: {
      /**  */
      partnerType: PartnerTypeEnum;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<ComboOptionDto[]> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/get-combo-options';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
      configs.params = { partnerType: params['partnerType'] };

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getComboList(
    params: {
      /**  */
      isActive?: boolean;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/get-combo-list';

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);
      configs.params = { isActive: params['isActive'] };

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
  ): Promise<PartnerDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/get-by-id/{id}';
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
  ): Promise<CommonResultDtoPartnerDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/pos/partner/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
