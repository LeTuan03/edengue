/** Generate by swagger-axios-codegen */
/* eslint-disable */
// @ts-nocheck
import {type AxiosInstance, type AxiosRequestConfig} from 'axios';
import {MoveStatusEnum, MoveTypeEnum, ProductShopSyncDto} from "@api/my-shop/index.defs";

export interface IRequestOptions extends AxiosRequestConfig {
    /**
     * show loading status
     */
    loading?: boolean;
    /**
     * display error message
     */
    showError?: boolean;
    /**
     * data security, extended fields are encrypted using the specified algorithm
     */
    security?: Record<string, 'md5' | 'sha1' | 'aes' | 'des'>;
    /**
     * indicates whether Authorization credentials are required for the request
     * @default true
     */
    withAuthorization?: boolean;
}

export interface IRequestConfig {
    method?: any;
    headers?: any;
    url?: any;
    data?: any;
    params?: any;
}

// Add options interface
export interface ServiceOptions {
    axios?: AxiosInstance;
    /** only in axios interceptor config*/
    loading: boolean;
    showError: boolean;
}

// Add default options
export const serviceOptions: ServiceOptions = {};

// Instance selector
export function axios(configs: IRequestConfig, resolve: (p: any) => void, reject: (p: any) => void): Promise<any> {
    if (serviceOptions.axios) {
        return serviceOptions.axios
            .request(configs)
            .then((res) => {
                resolve(res.data);
            })
            .catch((err) => {
                reject(err);
            });
    } else {
        throw new Error('please inject yourself instance like axios  ');
    }
}

export function getConfigs(method: string, contentType: string, url: string, options: any): IRequestConfig {
    const configs: IRequestConfig = {
        loading: serviceOptions.loading,
        showError: serviceOptions.showError,
        ...options,
        method,
        url
    };
    configs.headers = {
        ...options.headers,
        'Content-Type': contentType
    };
    return configs;
}

export const basePath = '';

export interface IList<T> extends Array<T> {
}

export interface List<T> extends Array<T> {
}

export interface IDictionary<TValue> {
    [key: string]: TValue;
}

export interface Dictionary<TValue> extends IDictionary<TValue> {
}

export interface IListResult<T> {
    items?: T[];
}

export class ListResultDto<T> implements IListResult<T> {
    items?: T[];
}

export interface IPagedResult<T> extends IListResult<T> {
    totalCount?: number;
    items?: T[];
}

export class PagedResultDto<T = any> implements IPagedResult<T> {
    totalCount?: number;
    items?: T[];
}

// customer definition
// empty

export interface ACCOUNT_MOVE_TYPE {
}

export interface CHANEL_SALE {
}

export interface PARTNER_TYPE {
}

export interface ProductInventoryStatus {
}

export interface TEMPLATE_PRINTER {
}

export interface AccountMoveDto {
    /**  */
    id?: string;

    /**  */
    cashBookId?: string;

    /**  */
    accountMoveCode?: string;

    /**  */
    accountMoveType?: ACCOUNT_MOVE_TYPE;

    /**  */
    accountMoveDate?: Date;

    /**  */
    accountMoveReasonType?: string;

    /**  */
    accountMoveReasonName?: string;

    /**  */
    partnerType?: PARTNER_TYPE;

    /**  */
    partnerId?: string;

    /**  */
    amount?: number;

    /**  */
    paymentMethod?: PAYMENT_METHOD;

    /**  */
    stockInventoryMoveType?: MOVE_TYPE;

    /**  */
    stockInventoryMoveId?: string;

    /**  */
    status?: MOVE_STATUS;

    /**  */
    notes?: string;

    /**  */
    description?: string;

    /**  */
    isIncludedFinancialReport?: boolean;

    /**  */
    isPayDebt?: boolean;

    /**  */
    accountMoveReasonTypeId?: string;

    /**  */
    income?: number;

    /**  */
    strPaymentMethod?: string;

    /**  */
    strStatus?: string;

    /**  */
    strPartnerType?: string;

    /**  */
    partnerName?: string;

    /**  */
    partnerPhone?: string;

    /**  */
    debtDetails?: DebtInfo_DetailsDto[];
}

export interface AccountMovePagingInputDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    rangeDate?: DateRangeDto;

    /**  */
    accountMoveType?: ACCOUNT_MOVE_TYPE;

    /**  */
    reasonTypeId?: string;

    /**  */
    paymentMethod?: PAYMENT_METHOD;

    /**  */
    status?: MOVE_STATUS;
}

export interface ActionApiDescriptionModel {
    /**  */
    uniqueName?: string;

    /**  */
    name?: string;

    /**  */
    httpMethod?: string;

    /**  */
    url?: string;

    /**  */
    supportedVersions?: string[];

    /**  */
    parametersOnMethod?: MethodParameterApiDescriptionModel[];

    /**  */
    parameters?: ParameterApiDescriptionModel[];

    /**  */
    returnValue?: ReturnValueApiDescriptionModel;

    /**  */
    allowAnonymous?: boolean;

    /**  */
    implementFrom?: string;
}

export interface AppBootstrapDto {
    /**  */
    setting?: object;

    /**  */
    user?: UserInformationDto;

    /**  */
    isLogined?: boolean;

    /**  */
    listAssignedShop?: UserCurrentShopAssign[];

    /**  */
    currentShop?: number;

    /**  */
    currentShopHashId?: string;
}

export interface ApplicationApiDescriptionModel {
    /**  */
    modules?: object;

    /**  */
    types?: object;
}

export interface ApplicationAuthConfigurationDto {
    /**  */
    grantedPolicies?: object;
}

export interface ApplicationConfigurationDto {
    /**  */
    localization?: ApplicationLocalizationConfigurationDto;

    /**  */
    auth?: ApplicationAuthConfigurationDto;

    /**  */
    setting?: ApplicationSettingConfigurationDto;

    /**  */
    currentUser?: CurrentUserDto;

    /**  */
    features?: ApplicationFeatureConfigurationDto;

    /**  */
    globalFeatures?: ApplicationGlobalFeatureConfigurationDto;

    /**  */
    multiTenancy?: MultiTenancyInfoDto;

    /**  */
    currentTenant?: CurrentTenantDto;

    /**  */
    timing?: TimingDto;

    /**  */
    clock?: ClockDto;

    /**  */
    objectExtensions?: ObjectExtensionsDto;

    /**  */
    extraProperties?: object;
}

export interface ApplicationFeatureConfigurationDto {
    /**  */
    values?: object;
}

export interface ApplicationGlobalFeatureConfigurationDto {
    /**  */
    enabledFeatures?: string[];
}

export interface ApplicationLocalizationConfigurationDto {
    /**  */
    values?: object;

    /**  */
    resources?: object;

    /**  */
    languages?: LanguageInfo[];

    /**  */
    currentCulture?: CurrentCultureDto;

    /**  */
    defaultResourceName?: string;

    /**  */
    languagesMap?: object;

    /**  */
    languageFilesMap?: object;
}

export interface ApplicationLocalizationDto {
    /**  */
    resources?: object;

    /**  */
    currentCulture?: CurrentCultureDto;
}

export interface ApplicationLocalizationResourceDto {
    /**  */
    texts?: object;

    /**  */
    baseResources?: string[];
}

export interface ApplicationSettingConfigurationDto {
    /**  */
    values?: object;
}

export interface AssignUserShopDto {
    /**  */
    userId?: string;

    /**  */
    listShopRole?: string[];
}

export interface BarcodeProductGetInpuDto {
    /**  */
    barCode?: string;

    /**  */
    priceListId?: string;
}

export interface BarcodeProductItemDto {
    /**  */
    barCode?: string;

    /**  */
    unitName?: string;

    /**  */
    price?: number;

    /**  */
    productName?: string;

    /**  */
    qtyPrint?: number;
}

export interface BarcodeProductPrintInput {
    /**  */
    products?: BarcodeProductItemDto[];

    /**  */
    setting?: ProductBarCodeLayoutSettingDto;
}

export interface CancelMoveStockDto {
    /**  */
    moveId?: string;

    /**  */
    idHash?: string;

    /**  */
    cancelReason?: string;
}

export interface CashbookStatisticsOutputDto {
    /**  */
    beginningBalance?: number;

    /**  */
    totalIncome?: number;

    /**  */
    totalCost?: number;

    /**  */
    endingBalance?: number;
}

export interface ChangePasswordCommand {
    /**  */
    currentPassword?: string;

    /**  */
    newPassword?: string;
}

export interface CheckCodeForgotPasswordQuery {
    /**  */
    code?: string;
}

export interface CheckStockMoveDetailDto {
    /**  */
    inventoryId?: string;

    /**  */
    inventoryRootDetailId?: string;

    /**  */
    inventoryLineDetailId?: string;

    /**  */
    moveId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveDetailType?: number;

    /**  */
    productId?: string;

    /**  */
    productHashId?: string;

    /**  */
    productUnitId?: string;

    /**  */
    unitName?: string;

    /**  */
    productTypeId?: number;

    /**  */
    productCategoryId?: number;

    /**  */
    productSubCategoryId?: number;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    lotNumber?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    invoiceId?: string;

    /**  */
    qty?: number;

    /**  */
    qtyConvert?: number;

    /**  */
    convertRate?: number;

    /**  */
    returnQty?: number;

    /**  */
    price?: number;

    /**  */
    priceBeforeTax?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountType?: number;

    /**  */
    discountValue?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountAfterDiscount?: number;

    /**  */
    discountAmountAllocation?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    status?: number;

    /**  */
    costPrice?: number;

    /**  */
    totalCostAmount?: number;

    /**  */
    partnerId?: string;

    /**  */
    partnerType?: number;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveRootDetailId?: string;

    /**  */
    relatedMoveLineDetailId?: string;

    /**  */
    productDetail?: ProductStockViewDto;

    /**  */
    moveLineDetailId?: string;

    /**  */
    moveRootDetailId?: string;

    /**  */
    openingInventoryQty?: number;

    /**  */
    closingInventoryQty?: number;

    /**  */
    note?: string;
}

export interface CheckStockMoveDto {
    /**  */
    moveId?: string;

    /**  */
    moveHashId?: string;

    /**  */
    inventoryId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveStatus?: number;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveTimeStr?: string;

    /**  */
    discountType?: number;

    /**  */
    discountValue?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    debtAmount?: number;

    /**  */
    paymentStatus?: number;

    /**  */
    paymentMethod?: number;

    /**  */
    totalQty?: number;

    /**  */
    invoiceId?: string;

    /**  */
    invoiceCode?: string;

    /**  */
    invoiceDate?: Date;

    /**  */
    note?: string;

    /**  */
    partnerId?: string;

    /**  */
    partnerType?: number;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveIdHash?: string;

    /**  */
    relatedMoveCode?: string;

    /**  */
    relatedMoveDate?: Date;

    /**  */
    relatedMoveType?: number;

    /**  */
    totalReturnQty?: number;

    /**  */
    cancelReason?: string;
}

export interface CheckStockTicketDto {
    /**  */
    productInTicket?: ProductMoveStockDto[];

    /**  */
    moveDto?: CheckStockMoveDto;

    /**  */
    items?: CheckStockMoveDetailDto[];

    /**  */
    moveDateOld?: Date;

    /**  */
    isDraft?: boolean;

    /**  */
    totalCostPriceInMove?: number;
}

export interface ClockDto {
    /**  */
    kind?: string;
}

export interface ComboOptionDto {
    /**  */
    value?: any | null;

    /**  */
    displayName?: string;

    /**  */
    data?: any | null;
}

export interface CommonResultDtoOfBoolean {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: boolean;
}

export interface CommonResultDtoOfCashbookStatisticsOutputDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: CashbookStatisticsOutputDto;
}

export interface CommonResultDtoOfCheckStockTicketDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: CheckStockTicketDto;
}

export interface CommonResultDtoOfCountryDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: CountryDto;
}

export interface CommonResultDtoOfCountryStateDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: CountryStateDto;
}

export interface CommonResultDtoOfCustomerComparisonDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: CustomerComparisonDto;
}

export interface CommonResultDtoOfCustomerDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: CustomerDto;
}

export interface CommonResultDtoOfDistrictDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: DistrictDto;
}

export interface CommonResultDtoOfEmployeeDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: EmployeeDto;
}

export interface CommonResultDtoOfExportSaleStockTicketDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ExportSaleStockTicketDto;
}

export interface CommonResultDtoOfExportStockTicketDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ExportStockTicketDto;
}

export interface CommonResultDtoOfFileUploadDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: FileUploadDto;
}

export interface CommonResultDtoOfGuid {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: string;
}

export interface CommonResultDtoOfIEnumerableOfProductLotDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ProductLotDto[];
}

export interface CommonResultDtoOfImportPartnerGroupOutputDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ImportPartnerGroupOutputDto;
}

export interface CommonResultDtoOfImportPartnerSupplierOutputDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ImportPartnerSupplierOutputDto;
}

export interface CommonResultDtoOfImportSaleInvoiceOutputDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ImportSaleInvoiceOutputDto;
}

export interface CommonResultDtoOfImportStockInvoiceReturnTicketDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ImportStockInvoiceReturnTicketDto;
}

export interface CommonResultDtoOfImportStockTicketDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ImportStockTicketDto;
}

export interface CommonResultDtoOfInt32 {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: number;
}

export interface CommonResultDtoOfInvoiceReturnDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: InvoiceReturnDto;
}

export interface CommonResultDtoOfJwtDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: JwtDto;
}

export interface CommonResultDtoOfListOfDataWarningProductStatusDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: DataWarningProductStatusDto[];
}

export interface CommonResultDtoOfListOfInvoiceReturnDetailSampleDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: InvoiceReturnDetailSampleDto[];
}

export interface CommonResultDtoOfListOfProductHotSaleDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ProductHotSaleDto[];
}

export interface CommonResultDtoOfMoveReasonTypeDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: MoveReasonTypeDto;
}

export interface CommonResultDtoOfNullableOfInt64 {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: string;
}

export interface CommonResultDtoOfPackageDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: PackageDto;
}

export interface CommonResultDtoOfPartnerDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: PartnerDto;
}

export interface CommonResultDtoOfPartnerGroupDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: PartnerGroupDto;
}

export interface CommonResultDtoOfPartnerTransactionDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: PartnerTransactionDto;
}

export interface CommonResultDtoOfProductDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ProductDto;
}

export interface CommonResultDtoOfProductGroupDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ProductGroupDto;
}

export interface CommonResultDtoOfProductPriceListDetailDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ProductPriceListDetailDto;
}

export interface CommonResultDtoOfProductPriceListDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ProductPriceListDto;
}

export interface CommonResultDtoOfRevenueComparisonDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: RevenueComparisonDto;
}

export interface CommonResultDtoOfRevenueDataByChanelDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: RevenueDataByChanelDto;
}

export interface CommonResultDtoOfRevenueDataInMonthDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: RevenueDataInMonthDto;
}

export interface CommonResultDtoOfRoleDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: RoleDto;
}

export interface CommonResultDtoOfSaleInvoiceComparisonDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: SaleInvoiceComparisonDto;
}

export interface CommonResultDtoOfSaleInvoiceDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: SaleInvoiceDto;
}

export interface CommonResultDtoOfSettingDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: SettingDto;
}

export interface CommonResultDtoOfShopBankAccountDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ShopBankAccountDto;
}

export interface CommonResultDtoOfShopDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ShopDto;
}

export interface CommonResultDtoOfShopTemplatePrinterDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ShopTemplatePrinterDto;
}

export interface CommonResultDtoOfShopWorkShiftDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: ShopWorkShiftDto;
}

export interface CommonResultDtoOfStockInventoryDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: StockInventoryDto;
}

export interface CommonResultDtoOfSummaryTotalClosingShiftDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: SummaryTotalClosingShiftDto;
}

export interface CommonResultDtoOfTemplatePrinterDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: TemplatePrinterDto;
}

export interface CommonResultDtoOfTenantDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: TenantDto;
}

export interface CommonResultDtoOfTransferStockTicketDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: TransferStockTicketDto;
}

export interface CommonResultDtoOfUserBaseDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: UserBaseDto;
}

export interface CommonResultDtoOfUserDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: UserDto;
}

export interface CommonResultDtoOfWardDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: WardDto;
}

export interface CommonResultDtoOfWarningExpiryProductDto {
    /**  */
    isSuccessful?: boolean;

    /**  */
    errorDetail?: CommonResultExtendDto;

    /**  */
    notification?: CommonResultExtendDto;

    /**  */
    errors?: ValidateInputDto[];

    /**  */
    data?: WarningExpiryProductDto;
}

export interface CommonResultExtendDto {
    /**  */
    code?: string;

    /**  */
    message?: string;

    /**  */
    data?: any | null;
}

export interface ControllerApiDescriptionModel {
    /**  */
    controllerName?: string;

    /**  */
    controllerGroupName?: string;

    /**  */
    isRemoteService?: boolean;

    /**  */
    isIntegrationService?: boolean;

    /**  */
    apiVersion?: string;

    /**  */
    type?: string;

    /**  */
    interfaces?: ControllerInterfaceApiDescriptionModel[];

    /**  */
    actions?: object;
}

export interface ControllerInterfaceApiDescriptionModel {
    /**  */
    type?: string;

    /**  */
    name?: string;

    /**  */
    methods?: InterfaceMethodApiDescriptionModel[];
}

export interface CounterByIsActivedItem {
    /**  */
    isActived?: boolean;

    /**  */
    totalCount?: number;
}

export interface CounterByIsActivedStatusDto {
    /**  */
    totalTrue?: number;

    /**  */
    totalFalse?: number;

    /**  */
    total?: number;

    /**  */
    items?: CounterByIsActivedItem[];
}

export interface CountryDto {
    /**  */
    id?: number;

    /**  */
    code?: string;

    /**  */
    name?: string;

    /**  */
    phoneCode?: string;

    /**  */
    currencyCode?: string;

    /**  */
    imageUrl?: string;

    /**  */
    isActived?: boolean;
}

export interface CountryStateDto {
    /**  */
    id?: number;

    /**  */
    countryId?: number;

    /**  */
    stateCode?: string;

    /**  */
    stateName?: string;

    /**  */
    stateLevel?: string;
}

export interface CreDebtCustomerSupplierCommand {
    /**  */
    partnerTransactionId?: string;

    /**  */
    patientId?: string;

    /**  */
    transactionDate?: Date;

    /**  */
    transactionName?: string;

    /**  */
    amount?: number;
}

export interface CreateUserCommand {
    /**  */
    userName?: string;

    /**  */
    email?: string;

    /**  */
    phoneNumber?: string;

    /**  */
    name?: string;

    /**  */
    isActived?: boolean;

    /**  */
    level?: string;

    /**  */
    isLockoutEnabled?: boolean;

    /**  */
    lockoutEnd?: Date;

    /**  */
    dynamicInformation?: object;

    /**  */
    listRoleId?: string[];

    /**  */
    extendData?: any | null;

    /**  */
    mustChangePassword?: boolean;

    /**  */
    lastModificationTime?: Date;

    /**  */
    birthDay?: Date;

    /**  */
    password?: string;
}

export interface CruCustomerDebtCommand {
    /**  */
    partnerTransactionId?: string;

    /**  */
    patientId?: string;

    /**  */
    transactionDate?: Date;

    /**  */
    transactionName?: string;

    /**  */
    amount?: number;
}

export interface CruPartnerAccountMoveInputDto {
    /**  */
    patientId?: string;

    /**  */
    moveDate?: Date;

    /**  */
    paymentMethod?: PAYMENT_METHOD;

    /**  */
    amount?: number;

    /**  */
    notes?: string;

    /**  */
    debtDetails?: DebtInfo_DetailsDto[];
}

export interface CurrentCultureDto {
    /**  */
    displayName?: string;

    /**  */
    englishName?: string;

    /**  */
    threeLetterIsoLanguageName?: string;

    /**  */
    twoLetterIsoLanguageName?: string;

    /**  */
    isRightToLeft?: boolean;

    /**  */
    cultureName?: string;

    /**  */
    name?: string;

    /**  */
    nativeName?: string;

    /**  */
    dateTimeFormat?: DateTimeFormatDto;
}

export interface CurrentShopTemplatePrinterOutputDto {
    /**  */
    name?: string;

    /**  */
    documentId?: string;

    /**  */
    path?: string;

    /**  */
    isDefault?: boolean;
}

export interface CurrentTenantDto {
    /**  */
    id?: string;

    /**  */
    name?: string;

    /**  */
    isAvailable?: boolean;
}

export interface CurrentUserDto {
    /**  */
    isAuthenticated?: boolean;

    /**  */
    id?: string;

    /**  */
    tenantId?: string;

    /**  */
    impersonatorUserId?: string;

    /**  */
    impersonatorTenantId?: string;

    /**  */
    impersonatorUserName?: string;

    /**  */
    impersonatorTenantName?: string;

    /**  */
    userName?: string;

    /**  */
    name?: string;

    /**  */
    surName?: string;

    /**  */
    email?: string;

    /**  */
    emailVerified?: boolean;

    /**  */
    phoneNumber?: string;

    /**  */
    phoneNumberVerified?: boolean;

    /**  */
    roles?: string[];

    /**  */
    sessionId?: string;
}

export interface CustomerComparisonDto {
    /**  */
    lastDayCustomer?: number;

    /**  */
    currentDayCustomer?: number;

    /**  */
    percentWithLastDay?: number;
}

export interface CustomerDebtReportDto {
    /**  */
    customerName?: string;

    /**  */
    customerCode?: string;

    /**  */
    beginingDebtPeriod?: number;

    /**  */
    endingDebtPeriod?: number;

    /**  */
    duringDebtPeriod?: number;

    /**  */
    totalPurchase?: number;

    /**  */
    totalPayment?: number;
}

export interface CustomerDebtRequestDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    partnerId?: string;

    /**  */
    rangeDate?: DateRangeDto;
}

export interface CustomerDto {
    /**  */
    id?: string;

    /**  */
    code?: string;

    /**  */
    name?: string;

    /**  */
    phone?: string;

    /**  */
    email?: string;

    /**  */
    street?: string;

    /**  */
    zone?: string;

    /**  */
    address?: string;

    /**  */
    gender?: GENDER;

    /**  */
    type?: PARTNER_TYPE;

    /**  */
    groupId?: string;

    /**  */
    categoryId?: number;

    /**  */
    debtAmount?: number;

    /**  */
    dateOfBirth?: Date;

    /**  */
    dateOfBirthCompare?: Date;

    /**  */
    yearOfBirth?: number;

    /**  */
    monthOfBirth?: number;

    /**  */
    placeOfBirth?: string;

    /**  */
    companyName?: string;

    /**  */
    taxCode?: string;

    /**  */
    taxBranch?: string;

    /**  */
    passport?: string;

    /**  */
    visaNo?: string;

    /**  */
    visaExpireDate?: Date;

    /**  */
    notes?: string;

    /**  */
    identityCardNumber?: string;

    /**  */
    identityCardIssueDate?: Date;

    /**  */
    identityCardIssuePlace?: string;

    /**  */
    imageUrl?: string;

    /**  */
    job?: string;

    /**  */
    jobCode?: string;

    /**  */
    title?: string;

    /**  */
    ethnic?: string;

    /**  */
    ethnicCode?: string;

    /**  */
    country?: string;

    /**  */
    countryCode?: string;

    /**  */
    religion?: string;

    /**  */
    marital?: number;

    /**  */
    childrenNumber?: number;

    /**  */
    districtCode?: string;

    /**  */
    cityCode?: string;

    /**  */
    wardCode?: string;

    /**  */
    bankCode?: string;

    /**  */
    bankAccountName?: string;

    /**  */
    bankAccountCode?: string;

    /**  */
    emergencyContact?: string;

    /**  */
    emergencyPhone?: string;

    /**  */
    countryId?: number;

    /**  */
    wardId?: number;

    /**  */
    shopId?: string;

    /**  */
    creatorShopId?: string;

    /**  */
    isActived?: boolean;

    /**  */
    strType?: string;

    /**  */
    strGender?: string;

    /**  */
    groupName?: string;

    /**  */
    fullAddress?: string;
}

export interface CustomerPagedRequestDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    partnerType?: PARTNER_TYPE;
}

export interface CustomerRevenueReportDetailDto {
    /**  */
    customerName?: string;

    /**  */
    customerCode?: string;

    /**  */
    totalPurchase?: number;

    /**  */
    totalDiscount?: number;

    /**  */
    totalVAT?: number;

    /**  */
    totalPayment?: number;

    /**  */
    totalDebt?: number;

    /**  */
    totalPayAgain?: number;

    /**  */
    totalRevenue?: number;

    /**  */
    strInvoiceCode?: string;

    /**  */
    strTotalAmount?: string;

    /**  */
    strInvoiceDateDetail?: string;

    /**  */
    strMoveType?: string;

    /**  */
    strCustomerName?: string;

    /**  */
    strCustomerCode?: string;

    /**  */
    invoiceCode?: string;

    /**  */
    invoiceDate?: Date;

    /**  */
    listInvoiceCode?: string[];

    /**  */
    listCustomerName?: string[];

    /**  */
    listCustomerCode?: string[];

    /**  */
    listTotalAmount?: number[];

    /**  */
    listInvoiceDateDetail?: Date[];

    /**  */
    listMoveType?: number[];

    /**  */
    invoiceAmount?: number;

    /**  */
    children?: CustomerRevenueReportDetailDto[];
}

export interface CustomerRevenueReportDto {
    /**  */
    customerName?: string;

    /**  */
    customerCode?: string;

    /**  */
    totalPurchase?: number;

    /**  */
    totalDiscount?: number;

    /**  */
    totalVAT?: number;

    /**  */
    totalPayment?: number;

    /**  */
    totalDebt?: number;

    /**  */
    totalPayAgain?: number;

    /**  */
    totalRevenue?: number;
}

export interface DataRevenueByDaysDto {
    /**  */
    day?: number;

    /**  */
    labelDay?: string;

    /**  */
    revenueInDay?: number;
}

export interface DataWarningProductStatusDto {
    /**  */
    productId?: string;

    /**  */
    productName?: string;

    /**  */
    productCode?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    qty?: number;

    /**  */
    lotNumber?: string;

    /**  */
    inventoryName?: string;

    /**  */
    restOfDays?: number;
}

export interface DateRangeDto {
    /**  */
    startDate?: Date;

    /**  */
    endDate?: Date;
}

export interface DateTimeFormatDto {
    /**  */
    calendarAlgorithmType?: string;

    /**  */
    dateTimeFormatLong?: string;

    /**  */
    shortDatePattern?: string;

    /**  */
    fullDateTimePattern?: string;

    /**  */
    dateSeparator?: string;

    /**  */
    shortTimePattern?: string;

    /**  */
    longTimePattern?: string;
}

export interface DebtInfoDto {
    /**  */
    partnerId?: string;

    /**  */
    partnerName?: string;

    /**  */
    partnerCode?: string;

    /**  */
    transactionDate?: Date;

    /**  */
    currentDebt?: number;

    /**  */
    debtLater?: number;

    /**  */
    amount?: number;

    /**  */
    notes?: string;

    /**  */
    debtDetails?: DebtInfo_DetailsDto[];
}

export interface DebtInfo_DetailsDto {
    /**  */
    stockInventoryMoveId?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveCode?: string;

    /**  */
    totalAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    debtAmount?: number;

    /**  */
    customerPays?: number;
}

export interface DeleteMoveStockDto {
    /**  */
    moveId?: string;

    /**  */
    idHash?: string;
}

export interface DistrictDto {
    /**  */
    id?: number;

    /**  */
    stateId?: number;

    /**  */
    stateCode?: string;

    /**  */
    stateName?: string;

    /**  */
    districtCode?: string;

    /**  */
    districtName?: string;

    /**  */
    districtLevel?: string;

    /**  */
    geometry?: any;
}

export interface EmployeeDto {
    /**  */
    id?: string;

    /**  */
    userId?: string;

    /**  */
    userName?: string;

    /**  */
    fullUserName?: string;

    /**  */
    departmentId?: string;

    /**  */
    certificate?: string;

    /**  */
    studyField?: string;

    /**  */
    studySchool?: string;

    /**  */
    workingCalendarId?: number;

    /**  */
    phoneNumber?: string;

    /**  */
    email?: string;

    /**  */
    isActived?: boolean;

    /**  */
    isHaveUserAccount?: boolean;

    /**  */
    signaturePhotoUrl?: string;

    /**  */
    passwordHash?: string;

    /**  */
    listRoleId?: string[];

    /**  */
    listInventoryId?: string[];

    /**  */
    listShopId?: number[];

    /**  */
    listStrRoleId?: string;

    /**  */
    listStrInventoryId?: string;

    /**  */
    listStrShopId?: string;
}

export interface EmployeePagedRequestDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    tenantId?: string;
}

export interface EmployeeProductReportDto {
    /**  */
    employeeName?: string;

    /**  */
    purchaseProduct?: number;

    /**  */
    payAgainProduct?: number;

    /**  */
    productName?: string;

    /**  */
    totalPurchase?: number;

    /**  */
    totalPayment?: number;

    /**  */
    totalPayAgain?: number;

    /**  */
    totalRevenue?: number;
}

export interface EmployeeRevenueReportDetailDto {
    /**  */
    employeeName?: string;

    /**  */
    totalPurchase?: number;

    /**  */
    totalDiscount?: number;

    /**  */
    totalVAT?: number;

    /**  */
    totalPayment?: number;

    /**  */
    totalDebt?: number;

    /**  */
    totalPayAgain?: number;

    /**  */
    totalRevenue?: number;

    /**  */
    strInvoiceCode?: string;

    /**  */
    strTotalAmount?: string;

    /**  */
    strInvoiceDateDetail?: string;

    /**  */
    strMoveType?: string;

    /**  */
    strEmployeeName?: string;

    /**  */
    invoiceCode?: string;

    /**  */
    invoiceDate?: Date;

    /**  */
    listInvoiceCode?: string[];

    /**  */
    listEmployeeName?: string[];

    /**  */
    listCustomerCode?: string[];

    /**  */
    listTotalAmount?: number[];

    /**  */
    listInvoiceDateDetail?: Date[];

    /**  */
    listMoveType?: number[];

    /**  */
    invoiceAmount?: number;

    /**  */
    children?: EmployeeRevenueReportDetailDto[];
}

export interface EmployeeRevenueReportDto {
    /**  */
    employeeName?: string;

    /**  */
    totalPurchase?: number;

    /**  */
    totalDiscount?: number;

    /**  */
    totalVAT?: number;

    /**  */
    totalPayment?: number;

    /**  */
    totalDebt?: number;

    /**  */
    totalPayAgain?: number;

    /**  */
    totalRevenue?: number;
}

export interface EntityExtensionDto {
    /**  */
    properties?: object;

    /**  */
    configuration?: object;
}

export interface ExcelProductStockMoveDto {
    /**  */
    rowId?: number;

    /**  */
    productCode?: string;

    /**  */
    productName?: string;

    /**  */
    lotNumber?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    expiryDateStr?: string;

    /**  */
    qty?: number;

    /**  */
    unitName?: string;

    /**  */
    price?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountAmount?: number;

    /**  */
    product?: ProductSearchWithUnitDto;

    /**  */
    moveDetail?: StockInventoryMoveDetailBaseDto;

    /**  */
    listErrorValidData?: ValidateErrorDetail[];

    /**  */
    isError?: boolean;
}

export interface ExportSaleStockDetailDto {
    /**  */
    inventoryId?: string;

    /**  */
    inventoryRootDetailId?: string;

    /**  */
    inventoryLineDetailId?: string;

    /**  */
    moveId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveDetailType?: number;

    /**  */
    productId?: string;

    /**  */
    productHashId?: string;

    /**  */
    productUnitId?: string;

    /**  */
    unitName?: string;

    /**  */
    productTypeId?: number;

    /**  */
    productCategoryId?: number;

    /**  */
    productSubCategoryId?: number;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    lotNumber?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    invoiceId?: string;

    /**  */
    qty?: number;

    /**  */
    qtyConvert?: number;

    /**  */
    convertRate?: number;

    /**  */
    returnQty?: number;

    /**  */
    price?: number;

    /**  */
    priceBeforeTax?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountType?: number;

    /**  */
    discountValue?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountAfterDiscount?: number;

    /**  */
    discountAmountAllocation?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    status?: number;

    /**  */
    costPrice?: number;

    /**  */
    totalCostAmount?: number;

    /**  */
    partnerId?: string;

    /**  */
    partnerType?: number;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveRootDetailId?: string;

    /**  */
    relatedMoveLineDetailId?: string;

    /**  */
    productDetail?: ProductStockViewDto;

    /**  */
    moveLineDetailId?: string;

    /**  */
    moveRootDetailId?: string;

    /**  */
    invoiceDetailsId?: string;

    /**  */
    note?: string;
}

export interface ExportSaleStockMoveDto {
    /**  */
    moveId?: string;

    /**  */
    moveHashId?: string;

    /**  */
    inventoryId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveStatus?: number;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveTimeStr?: string;

    /**  */
    discountType?: number;

    /**  */
    discountValue?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    debtAmount?: number;

    /**  */
    paymentStatus?: number;

    /**  */
    paymentMethod?: number;

    /**  */
    totalQty?: number;

    /**  */
    invoiceId?: string;

    /**  */
    invoiceCode?: string;

    /**  */
    invoiceDate?: Date;

    /**  */
    note?: string;

    /**  */
    partnerId?: string;

    /**  */
    partnerType?: number;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveIdHash?: string;

    /**  */
    relatedMoveCode?: string;

    /**  */
    relatedMoveDate?: Date;

    /**  */
    relatedMoveType?: number;

    /**  */
    totalReturnQty?: number;

    /**  */
    cancelReason?: string;

    /**  */
    creatorEmployeeId?: string;

    /**  */
    salePartnerId?: string;
}

export interface ExportSaleStockTicketDto {
    /**  */
    productInTicket?: ProductMoveStockDto[];

    /**  */
    moveDto?: ExportSaleStockMoveDto;

    /**  */
    items?: ExportSaleStockDetailDto[];

    /**  */
    moveDateOld?: Date;

    /**  */
    isDraft?: boolean;

    /**  */
    totalCostPriceInMove?: number;
}

export interface ExportStockMoveDetailDto {
    /**  */
    inventoryId?: string;

    /**  */
    inventoryRootDetailId?: string;

    /**  */
    inventoryLineDetailId?: string;

    /**  */
    moveId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveDetailType?: number;

    /**  */
    productId?: string;

    /**  */
    productHashId?: string;

    /**  */
    productUnitId?: string;

    /**  */
    unitName?: string;

    /**  */
    productTypeId?: number;

    /**  */
    productCategoryId?: number;

    /**  */
    productSubCategoryId?: number;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    lotNumber?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    invoiceId?: string;

    /**  */
    qty?: number;

    /**  */
    qtyConvert?: number;

    /**  */
    convertRate?: number;

    /**  */
    returnQty?: number;

    /**  */
    price?: number;

    /**  */
    priceBeforeTax?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountType?: number;

    /**  */
    discountValue?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountAfterDiscount?: number;

    /**  */
    discountAmountAllocation?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    status?: number;

    /**  */
    costPrice?: number;

    /**  */
    totalCostAmount?: number;

    /**  */
    partnerId?: string;

    /**  */
    partnerType?: number;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveRootDetailId?: string;

    /**  */
    relatedMoveLineDetailId?: string;

    /**  */
    productDetail?: ProductStockViewDto;

    /**  */
    moveLineDetailId?: string;

    /**  */
    moveRootDetailId?: string;

    /**  */
    note?: string;
}

export interface ExportStockMoveDto {
    /**  */
    moveId?: string;

    /**  */
    moveHashId?: string;

    /**  */
    inventoryId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveStatus?: number;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveTimeStr?: string;

    /**  */
    discountType?: number;

    /**  */
    discountValue?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    debtAmount?: number;

    /**  */
    paymentStatus?: number;

    /**  */
    paymentMethod?: number;

    /**  */
    totalQty?: number;

    /**  */
    invoiceId?: string;

    /**  */
    invoiceCode?: string;

    /**  */
    invoiceDate?: Date;

    /**  */
    note?: string;

    /**  */
    partnerId?: string;

    /**  */
    partnerType?: number;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveIdHash?: string;

    /**  */
    relatedMoveCode?: string;

    /**  */
    relatedMoveDate?: Date;

    /**  */
    relatedMoveType?: number;

    /**  */
    totalReturnQty?: number;

    /**  */
    cancelReason?: string;
}

export interface ExportStockTicketDto {
    /**  */
    productInTicket?: ProductMoveStockDto[];

    /**  */
    moveDto?: ExportStockMoveDto;

    /**  */
    items?: ExportStockMoveDetailDto[];

    /**  */
    moveDateOld?: Date;

    /**  */
    isDraft?: boolean;

    /**  */
    totalCostPriceInMove?: number;
}

export interface ExtensionEnumDto {
    /**  */
    fields?: ExtensionEnumFieldDto[];

    /**  */
    localizationResource?: string;
}

export interface ExtensionEnumFieldDto {
    /**  */
    name?: string;

    /**  */
    value?: any | null;
}

export interface ExtensionPropertyApiCreateDto {
    /**  */
    isAvailable?: boolean;
}

export interface ExtensionPropertyApiDto {
    /**  */
    onGet?: ExtensionPropertyApiGetDto;

    /**  */
    onCreate?: ExtensionPropertyApiCreateDto;

    /**  */
    onUpdate?: ExtensionPropertyApiUpdateDto;
}

export interface ExtensionPropertyApiGetDto {
    /**  */
    isAvailable?: boolean;
}

export interface ExtensionPropertyApiUpdateDto {
    /**  */
    isAvailable?: boolean;
}

export interface ExtensionPropertyAttributeDto {
    /**  */
    typeSimple?: string;

    /**  */
    config?: object;
}

export interface ExtensionPropertyDto {
    /**  */
    type?: string;

    /**  */
    typeSimple?: string;

    /**  */
    displayName?: LocalizableStringDto;

    /**  */
    api?: ExtensionPropertyApiDto;

    /**  */
    ui?: ExtensionPropertyUiDto;

    /**  */
    attributes?: ExtensionPropertyAttributeDto[];

    /**  */
    configuration?: object;

    /**  */
    defaultValue?: any | null;
}

export interface ExtensionPropertyUiDto {
    /**  */
    onTable?: ExtensionPropertyUiTableDto;

    /**  */
    onCreateForm?: ExtensionPropertyUiFormDto;

    /**  */
    onEditForm?: ExtensionPropertyUiFormDto;

    /**  */
    lookup?: ExtensionPropertyUiLookupDto;
}

export interface ExtensionPropertyUiFormDto {
    /**  */
    isVisible?: boolean;
}

export interface ExtensionPropertyUiLookupDto {
    /**  */
    url?: string;

    /**  */
    resultListPropertyName?: string;

    /**  */
    displayPropertyName?: string;

    /**  */
    valuePropertyName?: string;

    /**  */
    filterParamName?: string;
}

export interface ExtensionPropertyUiTableDto {
    /**  */
    isVisible?: boolean;
}

export interface FileUploadDto {
    /**  */
    fileName?: string;

    /**  */
    fileId?: string;

    /**  */
    mimeType?: string;

    /**  */
    bytes?: string;

    /**  */
    blobContainerPath?: string;

    /**  */
    absPath?: string;
}

export interface GetImportExcelTemplateQuery {
    /**  */
    productTypes?: ComboOptionDto[];
}

export interface GetListPermissionQuery {
    /**  */
    listRoleId?: string[];
}

export interface GetListUserAssignByRoleQuery {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    roleId?: string;
}

export interface GetProductInventoryAvailableQuery {
    /**  */
    inventoryId?: string;

    /**  */
    listProductId?: string[];
}

export interface GetProductLotNumberInventoryStockQuery {
    /**  */
    productId?: string;

    /**  */
    inventoryId?: string;

    /**  */
    offsetQty?: number;

    /**  */
    inventoryLineDetailId?: string;

    /**  */
    moveStatus?: number;
}

export interface GetProductLotSelectQuery {
    /**  */
    productId?: string;

    /**  */
    inventoryId?: string;
}

export interface GetProductUnitSelectQuery {
    /**  */
    productId?: string;
}

export interface GetProductUnitSelectWithPriceListQuery {
    /**  */
    productId?: string;

    /**  */
    priceListId?: string;
}

export interface GetReturnMoveQuery {
    /**  */
    relatedMoveLineDetailId?: string;
}

export interface GetUserByIdQuery {
    /**  */
    userId?: string;
}

export interface IanaTimeZone {
    /**  */
    timeZoneName?: string;
}

export interface ImportPartnerGroupInputDto {
    /**  */
    id?: string;

    /**  */
    groupId?: string;

    /**  */
    groupName?: string;

    /**  */
    groupCode?: string;

    /**  */
    groupType?: PARTNER_TYPE;

    /**  */
    notes?: string;

    /**  */
    shopId?: string;

    /**  */
    isActived?: boolean;

    /**  */
    listError?: string[];

    /**  */
    isValid?: boolean;

    /**  */
    strError?: string;
}

export interface ImportPartnerGroupOutputDto {
    /**  */
    errorImportList?: ImportPartnerGroupInputDto[];

    /**  */
    successImportList?: ImportPartnerGroupInputDto[];

    /**  */
    succesImportCount?: number;

    /**  */
    errorImportCount?: number;
}

export interface ImportPartnerSupplierInputDto {
    /**  */
    id?: string;

    /**  */
    code?: string;

    /**  */
    name?: string;

    /**  */
    phone?: string;

    /**  */
    email?: string;

    /**  */
    street?: string;

    /**  */
    zone?: string;

    /**  */
    address?: string;

    /**  */
    gender?: GENDER;

    /**  */
    type?: PARTNER_TYPE;

    /**  */
    groupId?: string;

    /**  */
    categoryId?: number;

    /**  */
    debtAmount?: number;

    /**  */
    dateOfBirth?: Date;

    /**  */
    dateOfBirthCompare?: Date;

    /**  */
    yearOfBirth?: number;

    /**  */
    monthOfBirth?: number;

    /**  */
    placeOfBirth?: string;

    /**  */
    companyName?: string;

    /**  */
    taxCode?: string;

    /**  */
    taxBranch?: string;

    /**  */
    passport?: string;

    /**  */
    visaNo?: string;

    /**  */
    visaExpireDate?: Date;

    /**  */
    notes?: string;

    /**  */
    identityCardNumber?: string;

    /**  */
    identityCardIssueDate?: Date;

    /**  */
    identityCardIssuePlace?: string;

    /**  */
    imageUrl?: string;

    /**  */
    job?: string;

    /**  */
    jobCode?: string;

    /**  */
    title?: string;

    /**  */
    ethnic?: string;

    /**  */
    ethnicCode?: string;

    /**  */
    country?: string;

    /**  */
    countryCode?: string;

    /**  */
    religion?: string;

    /**  */
    marital?: number;

    /**  */
    childrenNumber?: number;

    /**  */
    districtCode?: string;

    /**  */
    cityCode?: string;

    /**  */
    wardCode?: string;

    /**  */
    bankCode?: string;

    /**  */
    bankAccountName?: string;

    /**  */
    bankAccountCode?: string;

    /**  */
    emergencyContact?: string;

    /**  */
    emergencyPhone?: string;

    /**  */
    countryId?: number;

    /**  */
    wardId?: number;

    /**  */
    shopId?: string;

    /**  */
    creatorShopId?: string;

    /**  */
    isActived?: boolean;

    /**  */
    strType?: string;

    /**  */
    strGender?: string;

    /**  */
    groupName?: string;

    /**  */
    fullAddress?: string;

    /**  */
    listError?: string[];

    /**  */
    isValid?: boolean;

    /**  */
    strError?: string;
}

export interface ImportPartnerSupplierOutputDto {
    /**  */
    errorImportList?: ImportPartnerSupplierInputDto[];

    /**  */
    successImportList?: ImportPartnerSupplierInputDto[];

    /**  */
    succesImportCount?: number;

    /**  */
    errorImportCount?: number;
}

export interface ImportSaleInvoiceInputDto {
    /**  */
    id?: string;

    /**  */
    idHash?: string;

    /**  */
    invoiceCode?: string;

    /**  */
    partnerId?: string;

    /**  */
    creatorEmployeeId?: string;

    /**  */
    invoiceDate?: Date;

    /**  */
    status?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    discountType?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    debtAmount?: number;

    /**  */
    paymentMethod?: number;

    /**  */
    paymentBankCode?: string;

    /**  */
    paymentBankAccountCode?: string;

    /**  */
    paymentBankAccountName?: string;

    /**  */
    paymentStatus?: number;

    /**  */
    notes?: string;

    /**  */
    inventoryId?: string;

    /**  */
    canceledEmployeeId?: string;

    /**  */
    canceledDate?: Date;

    /**  */
    canceledReason?: string;

    /**  */
    totalQty?: number;

    /**  */
    totalReturnQty?: number;

    /**  */
    salePartnerId?: string;

    /**  */
    einvoiceNo?: string;

    /**  */
    einvoiceIssuedDate?: Date;

    /**  */
    einvoiceCanceledDate?: Date;

    /**  */
    einvoiceReservationCode?: string;

    /**  */
    einvoiceStatus?: number;

    /**  */
    einvoiceTransactionID?: string;

    /**  */
    einvoiceTransactionUuid?: string;

    /**  */
    isActived?: boolean;

    /**  */
    moveType?: MOVE_TYPE;

    /**  */
    lotInventoryJson?: string;

    /**  */
    relatedInvoiceId?: string;

    /**  */
    relatedInvoiceCode?: string;

    /**  */
    totalQtyConvert?: number;

    /**  */
    totalReturnQtyConvert?: number;

    /**  */
    paymentMethodJson?: string;

    /**  */
    shopBankAccountId?: string;

    /**  */
    saleInvoiceDetails?: SaleInvoiceDetailDto[];

    /**  */
    partnerName?: string;

    /**  */
    customerPhone?: string;

    /**  */
    customerAddress?: string;

    /**  */
    creatorEmployeeName?: string;

    /**  */
    creatorSalePartnerName?: string;

    /**  */
    invoiceTimeStr?: string;

    /**  */
    inventoryName?: string;

    /**  */
    relatedInvoiceIdHash?: string;

    /**  */
    paymentMethodObjDto?: PaymentMethodObjDto[];

    /**  */
    partnerCode?: string;

    /**  */
    parnerType?: PARTNER_TYPE;

    /**  */
    stt?: number;

    /**  */
    listError?: string[];

    /**  */
    isValid?: boolean;

    /**  */
    strError?: string;
}

export interface ImportSaleInvoiceOutputDto {
    /**  */
    errorImportList?: ImportSaleInvoiceInputDto[];

    /**  */
    successImportList?: ImportSaleInvoiceInputDto[];

    /**  */
    succesImportCount?: number;

    /**  */
    errorImportCount?: number;
}

export interface ImportStockInvoiceReturnDetailDto {
    /**  */
    inventoryId?: string;

    /**  */
    inventoryRootDetailId?: string;

    /**  */
    inventoryLineDetailId?: string;

    /**  */
    moveId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveDetailType?: number;

    /**  */
    productId?: string;

    /**  */
    productHashId?: string;

    /**  */
    productUnitId?: string;

    /**  */
    unitName?: string;

    /**  */
    productTypeId?: number;

    /**  */
    productCategoryId?: number;

    /**  */
    productSubCategoryId?: number;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    lotNumber?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    invoiceId?: string;

    /**  */
    qty?: number;

    /**  */
    qtyConvert?: number;

    /**  */
    convertRate?: number;

    /**  */
    returnQty?: number;

    /**  */
    price?: number;

    /**  */
    priceBeforeTax?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountType?: number;

    /**  */
    discountValue?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountAfterDiscount?: number;

    /**  */
    discountAmountAllocation?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    status?: number;

    /**  */
    costPrice?: number;

    /**  */
    totalCostAmount?: number;

    /**  */
    partnerId?: string;

    /**  */
    partnerType?: number;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveRootDetailId?: string;

    /**  */
    relatedMoveLineDetailId?: string;

    /**  */
    productDetail?: ProductStockViewDto;

    /**  */
    moveLineDetailId?: string;

    /**  */
    moveRootDetailId?: string;

    /**  */
    invoiceDetailsId?: string;

    /**  */
    note?: string;
}

export interface ImportStockInvoiceReturnMoveDto {
    /**  */
    moveId?: string;

    /**  */
    moveHashId?: string;

    /**  */
    inventoryId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveStatus?: number;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveTimeStr?: string;

    /**  */
    discountType?: number;

    /**  */
    discountValue?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    debtAmount?: number;

    /**  */
    paymentStatus?: number;

    /**  */
    paymentMethod?: number;

    /**  */
    totalQty?: number;

    /**  */
    invoiceId?: string;

    /**  */
    invoiceCode?: string;

    /**  */
    invoiceDate?: Date;

    /**  */
    note?: string;

    /**  */
    partnerId?: string;

    /**  */
    partnerType?: number;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveIdHash?: string;

    /**  */
    relatedMoveCode?: string;

    /**  */
    relatedMoveDate?: Date;

    /**  */
    relatedMoveType?: number;

    /**  */
    totalReturnQty?: number;

    /**  */
    cancelReason?: string;

    /**  */
    relatedInvoiceId?: string;
}

export interface ImportStockInvoiceReturnTicketDto {
    /**  */
    productInTicket?: ProductMoveStockDto[];

    /**  */
    moveDto?: ImportStockInvoiceReturnMoveDto;

    /**  */
    items?: ImportStockInvoiceReturnDetailDto[];

    /**  */
    moveDateOld?: Date;

    /**  */
    isDraft?: boolean;

    /**  */
    totalCostPriceInMove?: number;
}

export interface ImportStockMoveDetailDto {
    /**  */
    inventoryId?: string;

    /**  */
    inventoryRootDetailId?: string;

    /**  */
    inventoryLineDetailId?: string;

    /**  */
    moveId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveDetailType?: number;

    /**  */
    productId?: string;

    /**  */
    productHashId?: string;

    /**  */
    productUnitId?: string;

    /**  */
    unitName?: string;

    /**  */
    productTypeId?: number;

    /**  */
    productCategoryId?: number;

    /**  */
    productSubCategoryId?: number;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    lotNumber?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    invoiceId?: string;

    /**  */
    qty?: number;

    /**  */
    qtyConvert?: number;

    /**  */
    convertRate?: number;

    /**  */
    returnQty?: number;

    /**  */
    price?: number;

    /**  */
    priceBeforeTax?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountType?: number;

    /**  */
    discountValue?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountAfterDiscount?: number;

    /**  */
    discountAmountAllocation?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    status?: number;

    /**  */
    costPrice?: number;

    /**  */
    totalCostAmount?: number;

    /**  */
    partnerId?: string;

    /**  */
    partnerType?: number;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveRootDetailId?: string;

    /**  */
    relatedMoveLineDetailId?: string;

    /**  */
    productDetail?: ProductStockViewDto;

    /**  */
    moveLineDetailId?: string;

    /**  */
    moveRootDetailId?: string;
}

export interface ImportStockMoveDto {
    /**  */
    moveId?: string;

    /**  */
    moveHashId?: string;

    /**  */
    inventoryId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveStatus?: number;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveTimeStr?: string;

    /**  */
    discountType?: number;

    /**  */
    discountValue?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    debtAmount?: number;

    /**  */
    paymentStatus?: number;

    /**  */
    paymentMethod?: number;

    /**  */
    totalQty?: number;

    /**  */
    invoiceId?: string;

    /**  */
    invoiceCode?: string;

    /**  */
    invoiceDate?: Date;

    /**  */
    note?: string;

    /**  */
    partnerId?: string;

    /**  */
    partnerType?: number;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveIdHash?: string;

    /**  */
    relatedMoveCode?: string;

    /**  */
    relatedMoveDate?: Date;

    /**  */
    relatedMoveType?: number;

    /**  */
    totalReturnQty?: number;

    /**  */
    cancelReason?: string;
}

export interface ImportStockTicketDto {
    /**  */
    productInTicket?: ProductMoveStockDto[];

    /**  */
    moveDto?: ImportStockMoveDto;

    /**  */
    items?: ImportStockMoveDetailDto[];

    /**  */
    moveDateOld?: Date;

    /**  */
    isDraft?: boolean;

    /**  */
    totalCostPriceInMove?: number;
}

export interface InsertProductFromValidImportListCommand {
    /**  */
    listProduct?: ProductDto[];
}

export interface InterfaceMethodApiDescriptionModel {
    /**  */
    name?: string;

    /**  */
    parametersOnMethod?: MethodParameterApiDescriptionModel[];

    /**  */
    returnValue?: ReturnValueApiDescriptionModel;
}

export interface InventoryLineSyncDataDto {
    /**  */
    id?: string;

    /**  */
    isDeleted?: boolean;

    /**  */
    lastModificationTime?: Date;

    /**  */
    inventoryId?: string;

    /**  */
    stockInventoryRootDetailId?: string;

    /**  */
    stockInventoryLineId?: string;

    /**  */
    productId?: string;

    /**  */
    lotNumber?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    qty?: number;

    /**  */
    costPrice?: number;
}

export interface InventoryLineSyncResponseDto {
    /**  */
    newLastModificationTime?: Date;

    /**  */
    lines?: InventoryLineSyncDataDto[];
}

export interface InvoiceReturnDetailSampleDto {
    /**  */
    invoiceDate?: Date;

    /**  */
    invoiceCode?: string;

    /**  */
    productId?: string;

    /**  */
    productName?: string;

    /**  */
    productUnitId?: string;

    /**  */
    qty?: string;
}

export interface InvoiceReturnDto {
    /**  */
    id?: string;

    /**  */
    idHash?: string;

    /**  */
    invoiceCode?: string;

    /**  */
    partnerId?: string;

    /**  */
    creatorEmployeeId?: string;

    /**  */
    invoiceDate?: Date;

    /**  */
    status?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    discountType?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    debtAmount?: number;

    /**  */
    paymentMethod?: number;

    /**  */
    paymentBankCode?: string;

    /**  */
    paymentBankAccountCode?: string;

    /**  */
    paymentBankAccountName?: string;

    /**  */
    paymentStatus?: number;

    /**  */
    notes?: string;

    /**  */
    inventoryId?: string;

    /**  */
    canceledEmployeeId?: string;

    /**  */
    canceledDate?: Date;

    /**  */
    canceledReason?: string;

    /**  */
    totalQty?: number;

    /**  */
    totalReturnQty?: number;

    /**  */
    salePartnerId?: string;

    /**  */
    einvoiceNo?: string;

    /**  */
    einvoiceIssuedDate?: Date;

    /**  */
    einvoiceCanceledDate?: Date;

    /**  */
    einvoiceReservationCode?: string;

    /**  */
    einvoiceStatus?: number;

    /**  */
    einvoiceTransactionID?: string;

    /**  */
    einvoiceTransactionUuid?: string;

    /**  */
    isActived?: boolean;

    /**  */
    moveType?: MOVE_TYPE;

    /**  */
    lotInventoryJson?: string;

    /**  */
    relatedInvoiceId?: string;

    /**  */
    relatedInvoiceCode?: string;

    /**  */
    totalQtyConvert?: number;

    /**  */
    totalReturnQtyConvert?: number;

    /**  */
    paymentMethodJson?: string;

    /**  */
    shopBankAccountId?: string;

    /**  */
    saleInvoiceDetails?: SaleInvoiceDetailDto[];

    /**  */
    partnerName?: string;

    /**  */
    customerPhone?: string;

    /**  */
    customerAddress?: string;

    /**  */
    creatorEmployeeName?: string;

    /**  */
    creatorSalePartnerName?: string;

    /**  */
    invoiceTimeStr?: string;

    /**  */
    inventoryName?: string;

    /**  */
    relatedInvoiceIdHash?: string;

    /**  */
    paymentMethodObjDto?: PaymentMethodObjDto[];

    /**  */
    partnerCode?: string;

    /**  */
    parnerType?: PARTNER_TYPE;
}

export interface InvoiceStatusPagedCountDto {
    /**  */
    status?: number;

    /**  */
    totalCount?: number;
}

export interface JwtDto {
    /**  */
    accessToken?: string;

    /**  */
    expireInSeconds?: number;

    /**  */
    refreshToken?: string;
}

export interface LanguageInfo {
    /**  */
    cultureName?: string;

    /**  */
    uiCultureName?: string;

    /**  */
    displayName?: string;

    /**  */
    twoLetterISOLanguageName?: string;
}

export interface LocalizableStringDto {
    /**  */
    name?: string;

    /**  */
    resource?: string;
}

export interface LoginPasswordlessQuery {
    /**  */
    id?: string;
}

export interface MethodParameterApiDescriptionModel {
    /**  */
    name?: string;

    /**  */
    typeAsString?: string;

    /**  */
    type?: string;

    /**  */
    typeSimple?: string;

    /**  */
    isOptional?: boolean;

    /**  */
    defaultValue?: any | null;
}

export interface ModuleApiDescriptionModel {
    /**  */
    rootPath?: string;

    /**  */
    remoteServiceName?: string;

    /**  */
    controllers?: object;
}

export interface ModuleExtensionDto {
    /**  */
    entities?: object;

    /**  */
    configuration?: object;
}

export interface MoveReasonTypeDto {
    /**  */
    id?: string;

    /**  */
    reasonTypeName?: string;

    /**  */
    reasonTypeEnumId?: REASON_TYPE;

    /**  */
    reasonMoveType?: ACCOUNT_MOVE_TYPE;

    /**  */
    partnerType?: PARTNER_TYPE;

    /**  */
    isReasonTypeSystem?: boolean;

    /**  */
    isActived?: boolean;
}

export interface MoveReasonTypePagedRequestDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    tenantId?: string;

    /**  */
    reasonTypeEnumId?: number;

    /**  */
    reasonMoveType?: number;

    /**  */
    partnerType?: number;
}

export interface MultiTenancyInfoDto {
    /**  */
    isEnabled?: boolean;
}

export interface NameValue {
    /**  */
    name?: string;

    /**  */
    value?: string;
}

export interface ObjectExtensionsDto {
    /**  */
    modules?: object;

    /**  */
    enums?: object;
}

export interface OrdColumnFilter {
    /**  */
    isActived?: boolean[];
}

export interface OrdExportPaged {
    /**  */
    title?: string;

    /**  */
    columnNames?: string[];

    /**  */
    otherFields?: object;
}

export interface OrdPagedRequestDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;
}

export interface PackageDto {
    /**  */
    id?: string;

    /**  */
    packageRegistrationId?: string;

    /**  */
    packageRegistrationCode?: string;

    /**  */
    packageRegistrationName?: string;

    /**  */
    chargeTime?: number;

    /**  */
    freeTime?: number;

    /**  */
    totalTime?: number;

    /**  */
    timeUnit?: number;

    /**  */
    notes?: string;

    /**  */
    price?: number;

    /**  */
    packageAccountNumber?: number;

    /**  */
    packageShopNumber?: number;

    /**  */
    packageRegistrationType?: ShopPackageRegistrationType;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    isActived?: boolean;
}

export interface PagedResultDtoOfAccountMoveDto {
    /**  */
    items?: AccountMoveDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfCountryDto {
    /**  */
    items?: CountryDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfCountryStateDto {
    /**  */
    items?: CountryStateDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfCustomerDebtReportDto {
    /**  */
    items?: CustomerDebtReportDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfCustomerDto {
    /**  */
    items?: CustomerDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfCustomerRevenueReportDetailDto {
    /**  */
    items?: CustomerRevenueReportDetailDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfCustomerRevenueReportDto {
    /**  */
    items?: CustomerRevenueReportDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfDistrictDto {
    /**  */
    items?: DistrictDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfEmployeeDto {
    /**  */
    items?: EmployeeDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfEmployeeProductReportDto {
    /**  */
    items?: EmployeeProductReportDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfEmployeeRevenueReportDetailDto {
    /**  */
    items?: EmployeeRevenueReportDetailDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfEmployeeRevenueReportDto {
    /**  */
    items?: EmployeeRevenueReportDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfInvoiceReturnDto {
    /**  */
    items?: InvoiceReturnDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfMoveReasonTypeDto {
    /**  */
    items?: MoveReasonTypeDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfPackageDto {
    /**  */
    items?: PackageDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfPartnerDto {
    /**  */
    items?: PartnerDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfPartnerGroupDto {
    /**  */
    items?: PartnerGroupDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfPartnerTransactionDto {
    /**  */
    items?: PartnerTransactionDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfProductDto {
    /**  */
    items?: ProductDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfProductGroupDto {
    /**  */
    items?: ProductGroupDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfProductInventoryMoveDto {
    /**  */
    items?: ProductInventoryMoveDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfProductInventoryStockDto {
    /**  */
    items?: ProductInventoryStockDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfProductPriceListDetailDto {
    /**  */
    items?: ProductPriceListDetailDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfProductPriceListDto {
    /**  */
    items?: ProductPriceListDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfProductSearchWithUnitDto {
    /**  */
    items?: ProductSearchWithUnitDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfRoleDto {
    /**  */
    items?: RoleDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfRoleGetUserPagedDto {
    /**  */
    items?: RoleGetUserPagedDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfSaleInvoiceDto {
    /**  */
    items?: SaleInvoiceDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfSellReportProductOutputDto {
    /**  */
    items?: SellReportProductOutputDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfSellReportRevenueDetailOutputDto {
    /**  */
    items?: SellReportRevenueDetailOutputDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfSellReportRevenueOutputDto {
    /**  */
    items?: SellReportRevenueOutputDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfSettingDto {
    /**  */
    items?: SettingDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfShopBankAccountDto {
    /**  */
    items?: ShopBankAccountDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfShopDto {
    /**  */
    items?: ShopDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfShopSettingDto {
    /**  */
    items?: ShopSettingDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfShopTemplatePrinterGroupDto {
    /**  */
    items?: ShopTemplatePrinterGroupDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfShopWorkShiftDto {
    /**  */
    items?: ShopWorkShiftDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfStockInventoryDto {
    /**  */
    items?: StockInventoryDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfStockMovePagedOutputDto {
    /**  */
    items?: StockMovePagedOutputDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfSupplierProductReportDto {
    /**  */
    items?: SupplierProductReportDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfTemplatePrinterGroupDto {
    /**  */
    items?: TemplatePrinterGroupDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfTenantDto {
    /**  */
    items?: TenantDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfUserDto {
    /**  */
    items?: UserDto[];

    /**  */
    totalCount?: string;
}

export interface PagedResultDtoOfWardDto {
    /**  */
    items?: WardDto[];

    /**  */
    totalCount?: string;
}

export interface PagingCustomerRevenueReportDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    rangeDate?: DateRangeDto;
}

export interface PagingReportDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    rangeDate?: DateRangeDto;
}

export interface ParameterApiDescriptionModel {
    /**  */
    nameOnMethod?: string;

    /**  */
    name?: string;

    /**  */
    jsonName?: string;

    /**  */
    type?: string;

    /**  */
    typeSimple?: string;

    /**  */
    isOptional?: boolean;

    /**  */
    defaultValue?: any | null;

    /**  */
    constraintTypes?: string[];

    /**  */
    bindingSourceId?: string;

    /**  */
    descriptorName?: string;
}

export interface PartnerDto {
    /**  */
    id?: string;

    /**  */
    code?: string;

    /**  */
    name?: string;

    /**  */
    phone?: string;

    /**  */
    email?: string;

    /**  */
    street?: string;

    /**  */
    zone?: string;

    /**  */
    address?: string;

    /**  */
    gender?: GENDER;

    /**  */
    type?: PARTNER_TYPE;

    /**  */
    groupId?: string;

    /**  */
    categoryId?: number;

    /**  */
    debtAmount?: number;

    /**  */
    dateOfBirth?: Date;

    /**  */
    dateOfBirthCompare?: Date;

    /**  */
    yearOfBirth?: number;

    /**  */
    monthOfBirth?: number;

    /**  */
    placeOfBirth?: string;

    /**  */
    companyName?: string;

    /**  */
    taxCode?: string;

    /**  */
    taxBranch?: string;

    /**  */
    passport?: string;

    /**  */
    visaNo?: string;

    /**  */
    visaExpireDate?: Date;

    /**  */
    notes?: string;

    /**  */
    identityCardNumber?: string;

    /**  */
    identityCardIssueDate?: Date;

    /**  */
    identityCardIssuePlace?: string;

    /**  */
    imageUrl?: string;

    /**  */
    job?: string;

    /**  */
    jobCode?: string;

    /**  */
    title?: string;

    /**  */
    ethnic?: string;

    /**  */
    ethnicCode?: string;

    /**  */
    country?: string;

    /**  */
    countryCode?: string;

    /**  */
    religion?: string;

    /**  */
    marital?: number;

    /**  */
    childrenNumber?: number;

    /**  */
    districtCode?: string;

    /**  */
    cityCode?: string;

    /**  */
    wardCode?: string;

    /**  */
    bankCode?: string;

    /**  */
    bankAccountName?: string;

    /**  */
    bankAccountCode?: string;

    /**  */
    emergencyContact?: string;

    /**  */
    emergencyPhone?: string;

    /**  */
    countryId?: number;

    /**  */
    wardId?: number;

    /**  */
    shopId?: string;

    /**  */
    creatorShopId?: string;

    /**  */
    isActived?: boolean;
}

export interface PartnerGroupDto {
    /**  */
    id?: string;

    /**  */
    groupId?: string;

    /**  */
    groupName?: string;

    /**  */
    groupCode?: string;

    /**  */
    groupType?: PARTNER_TYPE;

    /**  */
    notes?: string;

    /**  */
    shopId?: string;

    /**  */
    isActived?: boolean;
}

export interface PartnerGroupPagedRequestDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    tenantId?: string;
}

export interface PartnerPagingInputDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    partnerType?: PARTNER_TYPE;
}

export interface PartnerSearchRequestDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    type?: number;
}

export interface PartnerSyncDataDto {
    /**  */
    newLastModificationTime?: Date;

    /**  */
    partners?: PartnerSyncDto[];
}

export interface PartnerSyncDto {
    /**  */
    id?: string;

    /**  */
    lastModificationTime?: Date;

    /**  */
    isDeleted?: boolean;
    isActive?: boolean;

    /**  */
    fts?: string;

    /**  */
    name?: string;

    /**  */
    code?: string;

    /**  */
    phone?: string;

    /**  */
    email?: string;

    /**  */
    street?: string;

    /**  */
    zone?: string;

    /**  */
    address?: string;

    /**  */
    gender?: GENDER;

    /**  */
    type?: PARTNER_TYPE;

    /**  */
    groupId?: string;

    /**  */
    categoryId?: number;

    /**  */
    dateOfBirth?: Date;
}

export interface PartnerTransactionDto {
    /**  */
    id?: string;

    /**  */
    patientId?: string;

    /**  */
    transactionCode?: string;

    /**  */
    transactionType?: MOVE_TYPE;

    /**  */
    transactionName?: string;

    /**  */
    transactionDate?: Date;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveType?: number;

    /**  */
    relatedMoveCode?: string;

    /**  */
    relatedTransactionId?: string;

    /**  */
    amount?: number;

    /**  */
    strTransactionType?: string;
}

export interface PartnerTransactionPagedRequestDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    rangeDate?: DateRangeDto;

    /**  */
    patientId?: string;
}

export interface PaymentMethodObjDto {
    /**  */
    paymentMethod?: PAYMENT_METHOD;

    /**  */
    paymentMethodName?: string;

    /**  */
    shopBankAccountId?: string;

    /**  */
    paymentAmount?: number;
}

export interface PriceListDetailGetPagedInputDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    priceListId?: string;

    /**  */
    priceListIdHash?: string;

    /**  */
    productGroupId?: string;

    /**  */
    isForAdd?: boolean;

    /**  */
    isNoPaged?: boolean;

    /**  */
    excludeProductIds?: string[];
}

export interface PriceListGetPagedInputDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    dateRange?: DateRangeDto;
}

export interface PrintStockMoveDto {
    /**  */
    moveIdHash?: string;

    /**  */
    moveType?: number;
}

export interface ProductBarCodeLayoutSettingDto {
    /**  */
    layoutType?: ProductBarcodeLayoutType;

    /**  */
    isDefault?: boolean;

    /**  */
    shopName?: string;

    /**  */
    currencyName?: string;

    /**  */
    isShowShop?: boolean;

    /**  */
    isShowProductName?: boolean;

    /**  */
    isShowPrice?: boolean;

    /**  */
    isShowCurrencyName?: boolean;

    /**  */
    isShowUnitName?: boolean;

    /**  */
    isShowUnitName2?: boolean;

    /**  */
    pageWidthMm?: number;

    /**  */
    pageHeightMn?: number;

    /**  */
    columnCount?: number;

    /**  */
    rowCount?: number;

    /**  */
    columnSpacing?: number;

    /**  */
    rowSpacing?: number;

    /**  */
    paddingTop?: number;

    /**  */
    paddingBottom?: number;

    /**  */
    paddingLeft?: number;

    /**  */
    paddingRight?: number;
}

export interface ProductDetailDto {
    /**  */
    productDto?: ProductDto;

    /**  */
    listProductUnit?: ProductUnitDto[];
}

export interface ProductDto {
    /**  */
    id?: string;

    /**  */
    idHash?: string;

    /**  */
    productCode?: string;

    /**  */
    productName?: string;

    /**  */
    productTypeId?: number;

    /**  */
    productCategoryId?: number;

    /**  */
    productCategoryName?: string;

    /**  */
    productSubCategoryId?: number;

    /**  */
    productSubCategoryName?: string;

    /**  */
    productPriceBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    productPrice?: number;

    /**  */
    imageUrl?: string;

    /**  */
    imageUrl1?: string;

    /**  */
    imageUrl2?: string;

    /**  */
    imageUrl3?: string;

    /**  */
    imageUrl4?: string;

    /**  */
    description?: string;

    /**  */
    basicUnitId?: string;

    /**  */
    basicUnitCode?: string;

    /**  */
    basicUnitName?: string;

    /**  */
    barcode?: string;

    /**  */
    monthExpiryDateWarning?: number;

    /**  */
    isProductUseInvetory?: boolean;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    isProductPriceInclueTax?: boolean;

    /**  */
    inventoryQtyMin?: number;

    /**  */
    inventoryQtyMax?: number;

    /**  */
    pId?: string;

    /**  */
    isActived?: boolean;

    /**  */
    costPrice?: number;

    /**  */
    isStatic?: boolean;

    /**  */
    listProductGroupId?: string[];

    /**  */
    unitItems?: ProductUnitDto[];

    /**  */
    inventoryCurrentQty?: number;

    /**  */
    inventoryCurrentCostPrice?: number;

    /**  */
    listInventoryByLot?: ProductLotNumberInitDto[];

    /**  */
    shopId?: string;

    /**  */
    isEditable?: boolean;

    /**  */
    productUnitId?: string;

    /**  */
    productUnitName?: string;

    /**  */
    convertRate?: number;

    /**  */
    isFavorite?: boolean;
}

export interface ProductGetPagedInputDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    productTypeId?: number;

    /**  */
    listProductGroup?: string[];

    /**  */
    moveType?: number;

    /**  */
    includeInventoryCurrentQty?: boolean;

    /**  */
    priceListId?: string;
}

export interface ProductGroupDto {
    /**  */
    id?: string;

    /**  */
    groupCode?: string;

    /**  */
    groupName?: string;

    /**  */
    orderNumber?: number;

    /**  */
    type?: ProductTypeEnum;

    /**  */
    notes?: string;

    /**  */
    pId?: string;

    /**  */
    shopId?: number;

    /**  */
    isActived?: boolean;
}

export interface ProductGroupGetPaged {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    type?: number;
}

export interface ProductGroupImportDto {
    /**  */
    id?: string;

    /**  */
    groupCode?: string;

    /**  */
    groupName?: string;

    /**  */
    orderNumber?: number;

    /**  */
    type?: ProductTypeEnum;

    /**  */
    notes?: string;

    /**  */
    pId?: string;

    /**  */
    shopId?: number;

    /**  */
    isActived?: boolean;

    /**  */
    listErrorValidData?: ValidateErrorDetail[];

    /**  */
    isError?: boolean;
}

export interface ProductHotSaleDto {
    /**  */
    productId?: string;

    /**  */
    productCount?: number;

    /**  */
    productName?: string;

    /**  */
    productPrice?: number;

    /**  */
    productCode?: string;

    /**  */
    imageUrl?: string;
}

export interface ProductInventoryMoveDto {
    /**  */
    id?: string;

    /**  */
    inventoryId?: string;

    /**  */
    productId?: string;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveHashId?: string;

    /**  */
    partnerType?: number;

    /**  */
    partnerId?: string;

    /**  */
    lotNumber?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    inventoryLineDetailId?: string;

    /**  */
    costPrice?: number;

    /**  */
    totalAmount?: number;

    /**  */
    totalCost?: number;

    /**  */
    qtyConvert?: number;

    /**  */
    openingInventoryQty?: number;

    /**  */
    closingInventoryQty?: number;

    /**  */
    status?: number;
}

export interface ProductInventoryMovePagedInput {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    productHashId?: string;

    /**  */
    inventoryId?: string;

    /**  */
    moveType?: number;

    /**  */
    partnerId?: string;

    /**  */
    inventoryLineDetailId?: string;

    /**  */
    moveDateRange?: DateRangeDto;
}

export interface ProductInventoryStockDto {
    /**  */
    inventoryId?: string;

    /**  */
    productId?: string;

    /**  */
    costPrice?: number;

    /**  */
    lotNumber?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    qty?: number;
}

export interface ProductInventoryStockPagedInput {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    productHashId?: string;

    /**  */
    inventoryId?: string;
}

export interface ProductLotDto {
    /**  */
    productId?: string;

    /**  */
    inventoryId?: string;

    /**  */
    stockInventoryLineId?: string;

    /**  */
    lotNumber?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    qty?: number;
}

export interface ProductLotNumberInitDto {
    /**  */
    productId?: string;

    /**  */
    inventoryId?: string;

    /**  */
    lotNumber?: string;

    /**  */
    qty?: number;

    /**  */
    expiryDate?: Date;

    /**  */
    costPrice?: number;
}

export interface ProductMoveStockDto {
    /**  */
    id?: string;

    /**  */
    productId?: string;

    /**  */
    isProductUseInvetory?: boolean;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    isProductPriceInclueTax?: boolean;

    /**  */
    productCode?: string;

    /**  */
    productName?: string;

    /**  */
    basicUnitId?: string;

    /**  */
    basicUnitCode?: string;

    /**  */
    basicUnitName?: string;
}

export interface ProductPriceListDetailDto {
    /**  */
    id?: string;

    /**  */
    priceListId?: string;

    /**  */
    productId?: string;

    /**  */
    productUnitId?: string;

    /**  */
    productPrice?: number;

    /**  */
    productCode?: string;

    /**  */
    productName?: string;

    /**  */
    costPrice?: number;

    /**  */
    generalPrice?: number;

    /**  */
    isDefault?: boolean;

    /**  */
    key?: string;

    /**  */
    isApplyAll?: boolean;

    /**  */
    calculateUsePrice?: CALCULATE_USE_PRICE;

    /**  */
    productPriceListDto?: ProductPriceListDto;
}

export interface ProductPriceListDetailSyncDto {
    /**  */
    id?: string;

    /**  */
    lastModificationTime?: Date;

    /**  */
    isDeleted?: boolean;

    /**  */
    priceListId?: string;

    /**  */
    productId?: string;

    /**  */
    productUnitId?: string;

    /**  */
    productPrice?: number;
}

export interface ProductPriceListDto {
    /**  */
    id?: string;

    /**  */
    idHash?: string;

    /**  */
    name?: string;

    /**  */
    startDate?: Date;

    /**  */
    endDate?: Date;

    /**  */
    isActive?: boolean;

    /**  */
    isDefault?: boolean;

    /**  */
    isAutoUpdatePrice?: boolean;

    /**  */
    isAutoCreateProduct?: boolean;

    /**  */
    calculatePriceMethod?: number;

    /**  */
    calculatePriceType?: number;

    /**  */
    calculatePriceValue?: number;

    /**  */
    productPriceListDetailDtos?: ProductPriceListDetailDto[];
}

export interface ProductPriceListSyncDataDto {
    /**  */
    newLastModificationTime?: Date;

    /**  */
    productPriceLists?: ProductPriceListSyncDto[];

    /**  */
    productPriceListDetails?: ProductPriceListDetailSyncDto[];
}

export interface ProductPriceListSyncDto {
    /**  */
    id?: string;

    /**  */
    lastModificationTime?: Date;

    /**  */
    isDeleted?: boolean;

    /**  */
    name?: string;

    /**  */
    startDate?: Date;

    /**  */
    endDate?: Date;

    /**  */
    isActive?: boolean;

    /**  */
    isDefault?: boolean;

    /**  */
    isAutoUpdatePrice?: boolean;

    /**  */
    isAutoCreateProduct?: boolean;

    /**  */
    calculatePriceMethod?: number;

    /**  */
    calculatePriceType?: number;

    /**  */
    calculatePriceValue?: number;
}

export interface ProductSearchWithUnitDto {
    /**  */
    productId?: string;

    /**  */
    productUnitId?: string;

    /**  */
    unitCode?: string;

    /**  */
    unitName?: string;

    /**  */
    productTypeId?: number;

    /**  */
    productCategoryId?: number;

    /**  */
    productSubCategoryId?: number;

    /**  */
    convertRate?: number;

    /**  */
    isBasicUnit?: boolean;

    /**  */
    latestImportPrice?: number;

    /**  */
    taxPercent?: number;

    /**  */
    isProductUseInvetory?: boolean;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    isProductPriceInclueTax?: boolean;

    /**  */
    price?: number;

    /**  */
    costPrice?: number;

    /**  */
    productCode?: string;

    /**  */
    productName?: string;

    /**  */
    barCode?: string;

    /**  */
    productHashId?: string;
}

export interface ProductStockViewDto {
    /**  */
    id?: string;

    /**  */
    productCode?: string;

    /**  */
    productName?: string;

    /**  */
    isProductUseInvetory?: boolean;

    /**  */
    isProductUseLotNumber?: boolean;
}

export interface ProductSyncDataDto {
    /**  */
    newLastModificationTime?: Date;

    /**  */
    products?: ProductSyncDto[];

    /**  */
    productUnits?: ProductUnitSyncDto[];
}

export interface ProductSyncDto {
    /**  */
    id?: string;

    /**  */
    idHash?: string;

    /**  */
    productCode?: string;

    /**  */
    productName?: string;

    /**  */
    productTypeId?: number;

    /**  */
    productCategoryId?: number;

    /**  */
    productCategoryName?: string;

    /**  */
    productSubCategoryId?: number;

    /**  */
    productSubCategoryName?: string;

    /**  */
    productPriceBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    productPrice?: number;

    /**  */
    imageUrl?: string;

    /**  */
    description?: string;

    /**  */
    basicUnitId?: string;

    /**  */
    basicUnitCode?: string;

    /**  */
    basicUnitName?: string;

    /**  */
    barcode?: string;

    /**  */
    monthExpiryDateWarning?: number;

    /**  */
    isProductUseInvetory?: boolean;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    isProductPriceInclueTax?: boolean;

    /**  */
    inventoryQtyMin?: number;

    /**  */
    inventoryQtyMax?: number;

    /**  */
    pId?: string;

    /**  */
    isActived?: boolean;

    /**  */
    costPrice?: number;

    /**  */
    lastModificationTime?: Date;

    /**  */
    isDeleted?: boolean;

    /**  */
    fts?: string;

    /**  */
    listGroupProductId?: string[];

    /**  */
    productBasicUnitId?: string;
}

export interface ProductUnitDto {
    /**  */
    id?: string;

    /**  */
    productId?: string;

    /**  */
    unitCode?: string;

    /**  */
    unitName?: string;

    /**  */
    convertRate?: number;

    /**  */
    latestImportPrice?: number;

    /**  */
    price?: number;

    /**  */
    barcode?: string;

    /**  */
    isBasicUnit?: boolean;

    /**  */
    isActive?: boolean;

    /**  */
    pId?: string;
}

export interface ProductUnitSelectDto {
    /**  */
    productId?: string;

    /**  */
    productUnitId?: string;

    /**  */
    unitName?: string;

    /**  */
    unitCode?: string;

    /**  */
    convertRate?: number;

    /**  */
    price?: number;

    /**  */
    latestImportPrice?: number;

    /**  */
    isBasicUnit?: boolean;

    /**  */
    barcode?: string;
}

export interface ProductUnitSyncDto extends ProductShopSyncDto {
    /**  */
    productId?: string;

    /**  */
    productUnitId?: string;

    /**  */
    unitCode?: string;

    /**  */
    unitName?: string;

    /**  */
    productTypeId?: number;

    /**  */
    productCategoryId?: number;

    /**  */
    productSubCategoryId?: number;

    /**  */
    convertRate?: number;

    /**  */
    isBasicUnit?: boolean;

    /**  */
    latestImportPrice?: number;

    /**  */
    taxPercent?: number;

    /**  */
    isProductUseInventory?: boolean;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    isProductPriceInclueTax?: boolean;

    /**  */
    price?: number;

    /**  */
    costPrice?: number;

    /**  */
    productCode?: string;

    /**  */
    productName?: string;

    /**  */
    barCode?: string;

    /**  */
    productHashId?: string;

    /**  */
    id?: string;

    /**  */
    lastModificationTime?: Date;

    /**  */
    isDeleted?: boolean;

    /**  */
    fts?: string;
}

export interface PropertyApiDescriptionModel {
    /**  */
    name?: string;

    /**  */
    jsonName?: string;

    /**  */
    type?: string;

    /**  */
    typeSimple?: string;

    /**  */
    isRequired?: boolean;

    /**  */
    minLength?: number;

    /**  */
    maxLength?: number;

    /**  */
    minimum?: string;

    /**  */
    maximum?: string;

    /**  */
    regex?: string;
}

export interface RemoteServiceErrorInfo {
    /**  */
    code?: string;

    /**  */
    message?: string;

    /**  */
    details?: string;

    /**  */
    data?: object;

    /**  */
    validationErrors?: RemoteServiceValidationErrorInfo[];
}

export interface RemoteServiceErrorResponse {
    /**  */
    error?: RemoteServiceErrorInfo;
}

export interface RemoteServiceValidationErrorInfo {
    /**  */
    message?: string;

    /**  */
    members?: string[];
}

export interface RemoveUserCommand {
    /**  */
    id?: string;
}

export interface ResetPasswordCommand {
    /**  */
    userId?: string;

    /**  */
    newPassword?: string;

    /**  */
    mustChangePassword?: boolean;
}

export interface RetryCloseStockProductCommand {
    /**  */
    productHashId?: string;

    /**  */
    productId?: string;

    /**  */
    inventoryId?: string;
}

export interface RetryCostPriceCommand {
    /**  */
    productHashId?: string;

    /**  */
    productId?: string;
}

export interface ReturnMoveStockDto {
    /**  */
    moveCode?: string;

    /**  */
    moveIdHash?: string;

    /**  */
    moveId?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveType?: number;

    /**  */
    qty?: number;

    /**  */
    unitName?: string;
}

export interface ReturnValueApiDescriptionModel {
    /**  */
    type?: string;

    /**  */
    typeSimple?: string;
}

export interface RevenueComparisonDto {
    /**  */
    lastDayRevenue?: number;

    /**  */
    currentDayRevenue?: number;

    /**  */
    percentWithLastDay?: number;
}

export interface RevenueDataByChanelDto {
    /**  */
    lastRevenue?: number;

    /**  */
    currentRevenue?: number;

    /**  */
    percentWithLastTime?: number;

    /**  */
    saleInvoiceCount?: number;
}

export interface RevenueDataInMonthDto {
    /**  */
    revenueInMonth?: number;

    /**  */
    listRevenueDetail?: DataRevenueByDaysDto[];
}

export interface RoleDto {
    /**  */
    id?: string;

    /**  */
    code?: string;

    /**  */
    name?: string;

    /**  */
    description?: string;

    /**  */
    isActived?: boolean;

    /**  */
    listPermissionName?: string[];
}

export interface RoleGetUserPagedDto {
    /**  */
    userId?: string;

    /**  */
    name?: string;

    /**  */
    userName?: string;

    /**  */
    email?: string;

    /**  */
    phoneNumber?: string;

    /**  */
    isActived?: boolean;
}

export interface RolePagedRequestDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    isIncludeListPermission?: boolean;
}

export interface RoleSetPermissionCommand {
    /**  */
    roleId?: string;

    /**  */
    listOfPermission?: string[];
}

export interface SaleInvoiceComparisonDto {
    /**  */
    lastDaySaleInvoice?: number;

    /**  */
    currentDaySaleInvoice?: number;

    /**  */
    percentWithLastDay?: number;
}

export interface SaleInvoiceDetailDto {
    /**  */
    id?: string;

    /**  */
    idHash?: string;

    /**  */
    invoiceId?: string;

    /**  */
    invoiceCode?: string;

    /**  */
    productId?: string;

    /**  */
    productUnitId?: string;

    /**  */
    productTypeId?: number;

    /**  */
    productCategoryId?: number;

    /**  */
    productSubCategoryId?: number;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    qty?: number;

    /**  */
    convertRate?: number;

    /**  */
    price?: number;

    /**  */
    priceBeforeTax?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    discountType?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountAfterDiscount?: number;

    /**  */
    discountAmountAllocation?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    notes?: string;

    /**  */
    status?: number;

    /**  */
    returnTotalAmount?: number;

    /**  */
    creatorEmployeeId?: string;

    /**  */
    isActived?: boolean;

    /**  */
    moveType?: MOVE_TYPE;

    /**  */
    qtyConvert?: number;

    /**  */
    returnQtyConvert?: number;

    /**  */
    lotInventoryJson?: string;

    /**  */
    costPrice?: number;

    /**  */
    totalCostAmount?: number;

    /**  */
    productPriceBeforeTax?: number;

    /**  */
    productCode?: string;

    /**  */
    productName?: string;

    /**  */
    imageUrl?: string;

    /**  */
    basicUnitName?: string;

    /**  */
    productPrice?: number;

    /**  */
    purchasedQty?: number;

    /**  */
    qtyByUnit?: number;

    /**  */
    lotNumber?: string;

    /**  */
    lotExpiryDate?: Date;

    /**  */
    sReturnQtyConvert?: string;
}

export interface SaleInvoiceDto {
    /**  */
    id?: string;

    /**  */
    idHash?: string;

    /**  */
    invoiceCode?: string;

    /**  */
    partnerId?: string;

    /**  */
    creatorEmployeeId?: string;

    /**  */
    invoiceDate?: Date;

    /**  */
    status?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    discountType?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    debtAmount?: number;

    /**  */
    paymentMethod?: number;

    /**  */
    paymentBankCode?: string;

    /**  */
    paymentBankAccountCode?: string;

    /**  */
    paymentBankAccountName?: string;

    /**  */
    paymentStatus?: number;

    /**  */
    notes?: string;

    /**  */
    inventoryId?: string;

    /**  */
    canceledEmployeeId?: string;

    /**  */
    canceledDate?: Date;

    /**  */
    canceledReason?: string;

    /**  */
    totalQty?: number;

    /**  */
    totalReturnQty?: number;

    /**  */
    salePartnerId?: string;

    /**  */
    einvoiceNo?: string;

    /**  */
    einvoiceIssuedDate?: Date;

    /**  */
    einvoiceCanceledDate?: Date;

    /**  */
    einvoiceReservationCode?: string;

    /**  */
    einvoiceStatus?: number;

    /**  */
    einvoiceTransactionID?: string;

    /**  */
    einvoiceTransactionUuid?: string;

    /**  */
    isActived?: boolean;

    /**  */
    moveType?: MOVE_TYPE;

    /**  */
    lotInventoryJson?: string;

    /**  */
    relatedInvoiceId?: string;

    /**  */
    relatedInvoiceCode?: string;

    /**  */
    totalQtyConvert?: number;

    /**  */
    totalReturnQtyConvert?: number;

    /**  */
    paymentMethodJson?: string;

    /**  */
    shopBankAccountId?: string;

    /**  */
    saleInvoiceDetails?: SaleInvoiceDetailDto[];

    /**  */
    partnerName?: string;

    /**  */
    customerPhone?: string;

    /**  */
    customerAddress?: string;

    /**  */
    creatorEmployeeName?: string;

    /**  */
    creatorSalePartnerName?: string;

    /**  */
    invoiceTimeStr?: string;

    /**  */
    inventoryName?: string;

    /**  */
    relatedInvoiceIdHash?: string;

    /**  */
    paymentMethodObjDto?: PaymentMethodObjDto[];

    /**  */
    partnerCode?: string;

    /**  */
    parnerType?: PARTNER_TYPE;
}

export interface SaleInvoiceGetListDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    dateRange?: DateRangeDto;

    /**  */
    status?: SaleInvoiceStatus;
}

export interface SellReportProductOutputDto {
    /**  */
    productCode?: string;

    /**  */
    productName?: string;

    /**  */
    basicUnitName?: string;

    /**  */
    qtyConvert?: number;

    /**  */
    discountAmount?: number;

    /**  */
    taxAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    returnQtyConvert?: number;

    /**  */
    returnTotalAmount?: number;

    /**  */
    finalPrice?: number;

    /**  */
    revenueAmount?: number;
}

export interface SellReportProductPagingInputDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    rangeDate?: DateRangeDto;
}

export interface SellReportRevenueDetailOutputDto {
    /**  */
    moveType?: MOVE_TYPE;

    /**  */
    partnerName?: string;

    /**  */
    invoiceDate?: Date;

    /**  */
    invoiceCode?: string;

    /**  */
    discountAmount?: number;

    /**  */
    taxAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    debtAmount?: number;

    /**  */
    totalRefund?: number;

    /**  */
    finalPrice?: number;

    /**  */
    details?: string;

    /**  */
    productName?: string;

    /**  */
    productCode?: string;

    /**  */
    children?: SellReportRevenueDetailOutputDto[];
}

export interface SellReportRevenueDetailtPagingInputDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    rangeDate?: DateRangeDto;
}

export interface SellReportRevenueOutputDto {
    /**  */
    invoiceDate?: Date;

    /**  */
    discountAmount?: number;

    /**  */
    taxAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    debtAmount?: number;

    /**  */
    totalRefund?: number;

    /**  */
    finalPrice?: number;
}

export interface SellReportRevenuePagingInputDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    rangeDate?: DateRangeDto;
}

export interface SendEmailForgotPasswordQuery {
    /**  */
    email?: string;
}

export interface SetValueSettingCommand {
    /**  */
    name?: string;

    /**  */
    value?: string;

    /**  */
    mustEncrypt?: boolean;

    /**  */
    isActived?: boolean;

    /**  */
    isJsonValue?: boolean;

    /**  */
    type?: SettingType;
}

export interface SettingDto {
    /**  */
    id?: string;

    /**  */
    tenantId?: string;

    /**  */
    userId?: string;

    /**  */
    name?: string;

    /**  */
    value?: string;

    /**  */
    rawValue?: string;

    /**  */
    mustEncrypt?: boolean;

    /**  */
    isActived?: boolean;

    /**  */
    type?: SettingType;
}

export interface SettingPagedRequestDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: SettingType;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;
}

export interface ShopBankAccountDto {
    /**  */
    id?: string;

    /**  */
    bankCode?: string;

    /**  */
    accountCode?: string;

    /**  */
    accountName?: string;

    /**  */
    notes?: string;

    /**  */
    isActived?: boolean;
}

export interface ShopDto {
    /**  */
    id?: number;

    /**  */
    code?: string;

    /**  */
    name?: string;

    /**  */
    address?: string;

    /**  */
    taxCode?: string;

    /**  */
    phone?: string;

    /**  */
    email?: string;

    /**  */
    logoUrl?: string;

    /**  */
    logoId?: string;

    /**  */
    provinceCode?: string;

    /**  */
    districtCode?: string;

    /**  */
    communeCode?: string;

    /**  */
    isActived?: boolean;

    /**  */
    isMain?: boolean;

    /**  */
    type?: ShopType;

    /**  */
    inventoryMainId?: string;

    /**  */
    cashBookMainId?: string;

    /**  */
    packageRegistrationType?: ShopPackageRegistrationType;

    /**  */
    packageRegistrationAccountNumber?: number;

    /**  */
    packageRegistrationCode?: string;

    /**  */
    packageRegistrationExpiryDate?: Date;

    /**  */
    ownerIdentityNumber?: string;

    /**  */
    ownerPhone?: string;

    /**  */
    ownerName?: string;

    /**  */
    tenantId?: string;
}

export interface ShopPagedRequestDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    tenantId?: string;
}

export interface ShopSettingDto {
    /**  */
    id?: string;

    /**  */
    name?: string;

    /**  */
    value?: string;

    /**  */
    userId?: string;
}

export interface ShopSettingPagingInputDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    userId?: string;
}

export interface ShopTemplatePrinterDto {
    /**  */
    id?: string;

    /**  */
    templatePrinterId?: string;

    /**  */
    templatePrintEnumId?: TEMPLATE_PRINTER;

    /**  */
    name?: string;

    /**  */
    fileName?: string;

    /**  */
    documentId?: string;

    /**  */
    notes?: string;

    /**  */
    isActived?: boolean;

    /**  */
    isDefault?: boolean;

    /**  */
    fileInfo?: TplFileInfo;
}

export interface ShopTemplatePrinterGroupDto {
    /**  */
    templatePrintEnumId?: TEMPLATE_PRINTER;

    /**  */
    staticName?: string;

    /**  */
    details?: ShopTemplatePrinterDto[];

    /**  */
    itemDefault?: ShopTemplatePrinterDto;
}

export interface ShopType {
}

export interface ShopWorkShiftDto {
    /**  */
    id?: string;

    /**  */
    idHash?: string;

    /**  */
    name?: string;

    /**  */
    startDate?: Date;

    /**  */
    endDate?: Date;

    /**  */
    openingCash?: number;

    /**  */
    openingCashDetails?: string;

    /**  */
    openingEmployeeId?: string;

    /**  */
    receiptQty?: number;

    /**  */
    receiptAmount?: number;

    /**  */
    returnPaymentQty?: number;

    /**  */
    returnPaymentAmount?: number;

    /**  */
    otherReceiptAmount?: number;

    /**  */
    otherPaymentAmount?: number;

    /**  */
    closingCash?: number;

    /**  */
    closingEmployeeId?: string;

    /**  */
    notes?: string;

    /**  */
    status?: SHOP_WORKSHIFT_STATUS;

    /**  */
    openingEmployeeName?: string;
}

export interface ShopWorkShiftGetPagedInputDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    dateRange?: DateRangeDto;
}

export interface SpendingInformationOutputDto {
    /**  */
    accountClass?: number;

    /**  */
    spentAmount?: number;

    /**  */
    spentAmountNeedUpgrade?: number;

    /**  */
    percentSpentAmount?: number;

    /**  */
    numberOfOrders?: number;

    /**  */
    numberOfOrdersNeedUpgrade?: number;

    /**  */
    percentNumberOfOrders?: number;
}

export interface StockBarcodeDto {
    /**  */
    id?: string;

    /**  */
    productUnitId?: string;

    /**  */
    productName?: string;

    /**  */
    productCode?: string;

    /**  */
    barcode?: string;

    /**  */
    price?: number;

    /**  */
    unitName?: string;

    /**  */
    qtyPrint?: number;
}

export interface StockInventoryDto {
    /**  */
    id?: string;

    /**  */
    idHash?: string;

    /**  */
    inventoryType?: number;

    /**  */
    inventoryCode?: string;

    /**  */
    inventoryName?: string;

    /**  */
    inventoryAddress?: string;

    /**  */
    inventoryTel?: string;

    /**  */
    inventoryEmail?: string;

    /**  */
    isActived?: boolean;

    /**  */
    listEmployeeId?: string[];

    /**  */
    strListEmployeeId?: string;
}

export interface StockInventoryMoveDetailBaseDto {
    /**  */
    inventoryId?: string;

    /**  */
    inventoryRootDetailId?: string;

    /**  */
    inventoryLineDetailId?: string;

    /**  */
    moveId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveDetailType?: number;

    /**  */
    productId?: string;

    /**  */
    productHashId?: string;

    /**  */
    productUnitId?: string;

    /**  */
    unitName?: string;

    /**  */
    productTypeId?: number;

    /**  */
    productCategoryId?: number;

    /**  */
    productSubCategoryId?: number;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    lotNumber?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    invoiceId?: string;

    /**  */
    qty?: number;

    /**  */
    qtyConvert?: number;

    /**  */
    convertRate?: number;

    /**  */
    returnQty?: number;

    /**  */
    price?: number;

    /**  */
    priceBeforeTax?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountType?: number;

    /**  */
    discountValue?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountAfterDiscount?: number;

    /**  */
    discountAmountAllocation?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    status?: number;

    /**  */
    costPrice?: number;

    /**  */
    totalCostAmount?: number;

    /**  */
    partnerId?: string;

    /**  */
    partnerType?: number;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveRootDetailId?: string;

    /**  */
    relatedMoveLineDetailId?: string;

    /**  */
    productDetail?: ProductStockViewDto;

    /**  */
    moveLineDetailId?: string;

    /**  */
    moveRootDetailId?: string;
}

export interface StockMoveItemShortDto {
    /**  */
    productName?: string;

    /**  */
    qty?: number;

    /**  */
    unitName?: string;

    /**  */
    price?: number;
}

export interface StockMovePagedCountDto {
    /**  */
    moveStatus?: number;

    /**  */
    totalCount?: number;
}

export interface StockMovePagedOutputDto {
    /**  */
    id?: string;

    /**  */
    idHash?: string;

    /**  */
    moveType?: MOVE_TYPE;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    partnerId?: string;

    /**  */
    totalAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    debtAmount?: number;

    /**  */
    moveStatus?: MOVE_STATUS;

    /**  */
    note?: string;

    /**  */
    relatedInventoryId?: string;

    /**  */
    relatedShopId?: string;

    /**  */
    inventoryId?: string;

    /**  */
    shopId?: number;

    /**  */
    isSourceTransferStock?: boolean;

    /**  */
    isReadOnly?: boolean;
    hasBeenReturned?: boolean;
}

export interface StockMovePagedRequestDto {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    isActived?: boolean;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    moveDateRange?: DateRangeDto;

    /**  */
    inventoryId?: string;

    /**  */
    partnerId?: string;

    /**  */
    moveStatus?: number;

    /**  */
    moveType?: number;
}

export interface SummaryPaggingAcountMove {
    /**  */
    status?: MOVE_STATUS;

    /**  */
    strStatus?: string;

    /**  */
    count?: number;
}

export interface SummaryTotalClosingShiftDto {
    /**  */
    startDate?: Date;

    /**  */
    endDate?: Date;

    /**  */
    receiptQty?: number;

    /**  */
    receiptAmount?: number;

    /**  */
    returnPaymentQty?: number;

    /**  */
    returnPaymentAmount?: number;

    /**  */
    otherReceiptAmount?: number;

    /**  */
    otherPaymentAmount?: number;

    /**  */
    closingCash?: number;

    /**  */
    qty?: number;
}

export interface SupplierProductReportDto {
    /**  */
    supplierName?: string;

    /**  */
    supplierCode?: string;

    /**  */
    productName?: string;

    /**  */
    productCode?: string;

    /**  */
    lotNumber?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    unitName?: string;

    /**  */
    moveCode?: string;

    /**  */
    totalAmount?: number;

    /**  */
    returnTotalAmount?: number;

    /**  */
    moveQty?: number;

    /**  */
    returnQty?: number;

    /**  */
    price?: number;

    /**  */
    totalMove?: number;

    /**  */
    productCount?: number;
}

export interface SyncDataRequestInputDto {
    /**  */
    lastModificationTime?: Date;
}

export interface TemplatePrinterDto {
    /**  */
    id?: string;

    /**  */
    templatePrintEnumId?: TEMPLATE_PRINTER;

    /**  */
    name?: string;

    /**  */
    fileName?: string;

    /**  */
    documentId?: string;

    /**  */
    notes?: string;

    /**  */
    isActived?: boolean;

    /**  */
    isDefault?: boolean;

    /**  */
    dictionaryPath?: string;
}

export interface TemplatePrinterGroupDto {
    /**  */
    templatePrintEnumId?: TEMPLATE_PRINTER;

    /**  */
    staticName?: string;

    /**  */
    details?: TemplatePrinterDto[];

    /**  */
    itemDefaultByDev?: TemplatePrinterDto;
}

export interface TenantCreateCommand {
    /**  */
    id?: string;

    /**  */
    code?: string;

    /**  */
    name?: string;

    /**  */
    isActived?: boolean;

    /**  */
    email?: string;

    /**  */
    phoneNumber?: string;

    /**  */
    address?: string;

    /**  */
    userNameAdminTenant?: string;

    /**  */
    passwordAdminTenant?: string;

    /**  */
    emailAdminTenant?: string;

    /**  */
    mainShopCode?: string;

    /**  */
    mainShopName?: string;

    /**  */
    mainShopAddress?: string;

    /**  */
    ownerIdentityNumber?: string;

    /**  */
    ownerPhone?: string;

    /**  */
    ownerName?: string;

}

export interface TenantDto {
    /**  */
    id?: string;

    /**  */
    code?: string;

    /**  */
    name?: string;

    /**  */
    isActived?: boolean;

    /**  */
    email?: string;

    /**  */
    phoneNumber?: string;

    /**  */
    address?: string;

    publishId?: string;
}

export interface TimeZone {
    /**  */
    iana?: IanaTimeZone;

    /**  */
    windows?: WindowsTimeZone;
}

export interface TimingDto {
    /**  */
    timeZone?: TimeZone;
}

export interface TplFileInfo {
    /**  */
    templatePrinterId?: string;

    /**  */
    name?: string;

    /**  */
    templatePrintEnumId?: TEMPLATE_PRINTER;

    /**  */
    fileName?: string;

    /**  */
    isDefault?: boolean;

    /**  */
    fileId?: string;

    /**  */
    mimeType?: string;

    /**  */
    blobContainerPath?: string;

    /**  */
    absPath?: string;
}

export interface TransferStockMoveDetailDto {
    /**  */
    inventoryId?: string;

    /**  */
    inventoryRootDetailId?: string;

    /**  */
    inventoryLineDetailId?: string;

    /**  */
    moveId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveDetailType?: number;

    /**  */
    productId?: string;

    /**  */
    productHashId?: string;

    /**  */
    productUnitId?: string;

    /**  */
    unitName?: string;

    /**  */
    productTypeId?: number;

    /**  */
    productCategoryId?: number;

    /**  */
    productSubCategoryId?: number;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    lotNumber?: string;

    /**  */
    expiryDate?: Date;

    /**  */
    invoiceId?: string;

    /**  */
    qty?: number;

    /**  */
    qtyConvert?: number;

    /**  */
    convertRate?: number;

    /**  */
    returnQty?: number;

    /**  */
    price?: number;

    /**  */
    priceBeforeTax?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountType?: number;

    /**  */
    discountValue?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountAfterDiscount?: number;

    /**  */
    discountAmountAllocation?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    status?: number;

    /**  */
    costPrice?: number;

    /**  */
    totalCostAmount?: number;

    /**  */
    partnerId?: string;

    /**  */
    partnerType?: number;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveRootDetailId?: string;

    /**  */
    relatedMoveLineDetailId?: string;

    /**  */
    productDetail?: ProductStockViewDto;

    /**  */
    moveLineDetailId?: string;

    /**  */
    moveRootDetailId?: string;

    /**  */
    shopId?: number;

    /**  */
    note?: string;
}

export interface TransferStockMoveDto {
    /**  */
    moveId?: string;

    /**  */
    moveHashId?: string;

    /**  */
    inventoryId?: string;

    /**  */
    moveType?: number;

    /**  */
    moveStatus?: number;

    /**  */
    moveCode?: string;

    /**  */
    moveDate?: Date;

    /**  */
    moveTimeStr?: string;

    /**  */
    discountType?: number;

    /**  */
    discountValue?: number;

    /**  */
    discountPercent?: number;

    /**  */
    discountAmount?: number;

    /**  */
    totalAmountBeforeDiscount?: number;

    /**  */
    totalAmountBeforeTax?: number;

    /**  */
    taxAmount?: number;

    /**  */
    totalAmount?: number;

    /**  */
    paymentAmount?: number;

    /**  */
    debtAmount?: number;

    /**  */
    paymentStatus?: number;

    /**  */
    paymentMethod?: number;

    /**  */
    totalQty?: number;

    /**  */
    invoiceId?: string;

    /**  */
    invoiceCode?: string;

    /**  */
    invoiceDate?: Date;

    /**  */
    note?: string;

    /**  */
    partnerId?: string;

    /**  */
    partnerType?: number;

    /**  */
    relatedMoveId?: string;

    /**  */
    relatedMoveIdHash?: string;

    /**  */
    relatedMoveCode?: string;

    /**  */
    relatedMoveDate?: Date;

    /**  */
    relatedMoveType?: number;

    /**  */
    totalReturnQty?: number;

    /**  */
    cancelReason?: string;

    /**  */
    toShopId?: number;

    /**  */
    toInventoryId?: string;

    /**  */
    relatedInventoryId?: string;

    /**  */
    relatedShopId?: string;

    /**  */
    shopId?: number;

    /**  */
    isSourceTransferStock?: boolean;
}

export interface TransferStockTicketDto {
    /**  */
    productInTicket?: ProductMoveStockDto[];

    /**  */
    moveDto?: TransferStockMoveDto;

    /**  */
    items?: TransferStockMoveDetailDto[];

    /**  */
    moveDateOld?: Date;

    /**  */
    isDraft?: boolean;

    /**  */
    totalCostPriceInMove?: number;

    /**  */
    receiveRelatedMoveId?: string;
}

export interface TreeUserShopAssignDto {
    /**  */
    shopAssigned?: string[];

    /**  */
    treeData?: TreeUserShopNode[];
}

export interface TreeUserShopNode {
    /**  */
    title?: string;

    /**  */
    key?: string;

    /**  */
    children?: TreeUserShopNode[];
}

export interface TypeApiDescriptionModel {
    /**  */
    baseType?: string;

    /**  */
    isEnum?: boolean;

    /**  */
    enumNames?: string[];

    /**  */
    enumValues?: any | null[];

    /**  */
    genericArguments?: string[];

    /**  */
    properties?: PropertyApiDescriptionModel[];
}

export interface UnassignUserCommand {
    /**  */
    userId?: string;

    /**  */
    roleId?: string;
}

export interface UpdateImgUrlProductCommand {
    /**  */
    idHash?: string;

    /**  */
    imgUrl?: string;

    /**  */
    imgIndex?: number;
}

export interface UpdateListUnitCommand {
    /**  */
    productIdHash?: string;

    /**  */
    productId?: string;

    /**  */
    basicUnitId?: string;

    /**  */
    basicUnitCode?: string;

    /**  */
    basicUnitName?: string;

    /**  */
    basicUnitPrice?: number;

    /**  */
    basicUnitBarcode?: string;

    /**  */
    unitItems?: ProductUnitDto[];
}

export interface UpdateUserCommand {
    /**  */
    userName?: string;

    /**  */
    email?: string;

    /**  */
    phoneNumber?: string;

    /**  */
    name?: string;

    /**  */
    isActived?: boolean;

    /**  */
    level?: string;

    /**  */
    isLockoutEnabled?: boolean;

    /**  */
    lockoutEnd?: Date;

    /**  */
    dynamicInformation?: object;

    /**  */
    listRoleId?: string[];

    /**  */
    extendData?: any | null;

    /**  */
    mustChangePassword?: boolean;

    /**  */
    lastModificationTime?: Date;

    /**  */
    birthDay?: Date;

    /**  */
    id?: string;

    /**  */
    password?: string;
}

export interface UpdateUserInformationCommand {
    /**  */
    name?: string;

    /**  */
    email?: string;

    /**  */
    phoneNumber?: string;

    /**  */
    extendData?: any | null;
}

export interface UserAssignOrUnassignOneRoleCommand {
    /**  */
    userId?: string;

    /**  */
    roleId?: string;

    /**  */
    isNewAssign?: boolean;
}

export interface UserAssignRoleCommand {
    /**  */
    userId?: string;

    /**  */
    listRoleId?: string[];

    /**  */
    listPermission?: string[];
}

export interface UserBaseDto {
    /**  */
    userName?: string;

    /**  */
    email?: string;

    /**  */
    phoneNumber?: string;

    /**  */
    name?: string;

    /**  */
    isActived?: boolean;

    /**  */
    level?: string;

    /**  */
    isLockoutEnabled?: boolean;

    /**  */
    lockoutEnd?: Date;

    /**  */
    dynamicInformation?: object;

    /**  */
    listRoleId?: string[];

    /**  */
    extendData?: any | null;

    /**  */
    mustChangePassword?: boolean;

    /**  */
    lastModificationTime?: Date;

    /**  */
    birthDay?: Date;
}

export interface UserCurrentShopAssign {
    /**  */
    shopId?: number;

    /**  */
    shopIdHash?: string;

    /**  */
    shopName?: string;

    /**  */
    shopCode?: string;

    /**  */
    isMain?: boolean;
}

export interface UserDto {
    /**  */
    userName?: string;

    /**  */
    email?: string;

    /**  */
    phoneNumber?: string;

    /**  */
    name?: string;

    /**  */
    isActived?: boolean;

    /**  */
    level?: string;

    /**  */
    isLockoutEnabled?: boolean;

    /**  */
    lockoutEnd?: Date;

    /**  */
    dynamicInformation?: object;

    /**  */
    listRoleId?: string[];

    /**  */
    extendData?: any | null;

    /**  */
    mustChangePassword?: boolean;

    /**  */
    lastModificationTime?: Date;

    /**  */
    birthDay?: Date;

    /**  */
    id?: string;
}

export interface UserGetPagedQuery {
    /**  */
    maxResultCount?: number;

    /**  */
    skipCount?: number;

    /**  */
    sorting?: string;

    /**  */
    filter?: string;

    /**  */
    type?: number;

    /**  */
    export?: OrdExportPaged;

    /**  */
    filters?: OrdColumnFilter;

    /**  */
    maxGetAllSize?: number;

    /**  */
    extendFilter?: any | null;

    /**  */
    level?: string;

    /**  */
    isActived?: boolean;

    /**  */
    userName?: string;

    /**  */
    birthDay?: DateRangeDto;
}

export interface UserInformationDto {
    /**  */
    userName?: string;

    /**  */
    email?: string;

    /**  */
    phoneNumber?: string;

    /**  */
    name?: string;

    /**  */
    isActived?: boolean;

    /**  */
    level?: string;

    /**  */
    isLockoutEnabled?: boolean;

    /**  */
    lockoutEnd?: Date;

    /**  */
    dynamicInformation?: object;

    /**  */
    listRoleId?: string[];

    /**  */
    extendData?: any | null;

    /**  */
    mustChangePassword?: boolean;

    /**  */
    lastModificationTime?: Date;

    /**  */
    birthDay?: Date;

    /**  */
    id?: string;

    /**  */
    tenantId?: string;

    /**  */
    tenantCode?: string;

    /**  */
    tenantName?: string;

    /**  */
    tenantDto?: any | null;

    /**  */
    isSuperAdmin?: boolean;

    /**  */
    listPermission?: string[];
}

export interface ValidateErrorDetail {
    /**  */
    error?: string;

    /**  */
    data?: any | null;
}

export interface ValidateInputDto {
    /**  */
    propertyName?: string;

    /**  */
    errorMessage?: string;

    /**  */
    errorCode?: string;
}

export interface ValidateProductExcelItemDto {
    /**  */
    id?: string;

    /**  */
    idHash?: string;

    /**  */
    productCode?: string;

    /**  */
    productName?: string;

    /**  */
    productTypeId?: number;

    /**  */
    productCategoryId?: number;

    /**  */
    productCategoryName?: string;

    /**  */
    productSubCategoryId?: number;

    /**  */
    productSubCategoryName?: string;

    /**  */
    productPriceBeforeTax?: number;

    /**  */
    taxPercent?: number;

    /**  */
    productPrice?: number;

    /**  */
    imageUrl?: string;

    /**  */
    imageUrl1?: string;

    /**  */
    imageUrl2?: string;

    /**  */
    imageUrl3?: string;

    /**  */
    imageUrl4?: string;

    /**  */
    description?: string;

    /**  */
    basicUnitId?: string;

    /**  */
    basicUnitCode?: string;

    /**  */
    basicUnitName?: string;

    /**  */
    barcode?: string;

    /**  */
    monthExpiryDateWarning?: number;

    /**  */
    isProductUseInvetory?: boolean;

    /**  */
    isProductUseLotNumber?: boolean;

    /**  */
    isProductPriceInclueTax?: boolean;

    /**  */
    inventoryQtyMin?: number;

    /**  */
    inventoryQtyMax?: number;

    /**  */
    pId?: string;

    /**  */
    isActived?: boolean;

    /**  */
    costPrice?: number;

    /**  */
    isStatic?: boolean;

    /**  */
    listProductGroupId?: string[];

    /**  */
    unitItems?: ProductUnitDto[];

    /**  */
    inventoryCurrentQty?: number;

    /**  */
    inventoryCurrentCostPrice?: number;

    /**  */
    listInventoryByLot?: ProductLotNumberInitDto[];

    /**  */
    shopId?: string;

    /**  */
    isEditable?: boolean;

    /**  */
    productUnitId?: string;

    /**  */
    productUnitName?: string;

    /**  */
    convertRate?: number;

    /**  */
    isFavorite?: boolean;

    /**  */
    listErrorValidData?: ValidateErrorDetail[];

    /**  */
    isError?: boolean;
}

export interface ValidateProductImportExcelQuery {
    /**  */
    products?: ValidateProductExcelItemDto[];
}

export interface ValidateProductImportResult {
    /**  */
    listSuccess?: ValidateProductExcelItemDto[];

    /**  */
    listError?: ValidateProductExcelItemDto[];
}

export interface ValueTupleOfStringString {
}

export interface WardDto {
    /**  */
    id?: number;

    /**  */
    countryId?: number;

    /**  */
    countryCode?: string;

    /**  */
    countryName?: string;

    /**  */
    stateId?: number;

    /**  */
    stateCode?: string;

    /**  */
    stateName?: string;

    /**  */
    districtId?: number;

    /**  */
    districtCode?: string;

    /**  */
    districtName?: string;

    /**  */
    wardCode?: string;

    /**  */
    wardName?: string;

    /**  */
    wardLevel?: string;

    /**  */
    areaFullName?: string;

    /**  */
    areaShortName?: string;

    /**  */
    acronyms?: string;
}

export interface WarningExpiryProductDto {
    /**  */
    countWarningExpiry?: number;

    /**  */
    countExpiried?: number;

    /**  */
    countOutOfStock?: number;
}

export interface WindowsTimeZone {
    /**  */
    timeZoneId?: string;
}

export type ACCOUNT_MOVE_TYPE = 1 | 2;

export type CALCULATE_USE_PRICE = 1 | 2 | 3;

export type CHANEL_SALE = 1 | 2 | 3 | 4;

export type GENDER = 1 | 2;

export type MOVE_STATUS = MoveStatusEnum;

export type MOVE_TYPE = MoveTypeEnum;

export type PARTNER_TYPE = 1 | 2 | 3 | 4 | 5 | 999;

export type PAYMENT_METHOD = 1 | 2 | 3 | 5;

export type ProductBarcodeLayoutType = 1 | 2;

export type ProductInventoryStatus = 1 | 2 | 3;

export type ProductTypeEnum = 1 | 2 | 3;

export type REASON_TYPE = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19;

export type SHOP_WORKSHIFT_STATUS = 1 | 2;

export type SaleInvoiceStatus = 1 | 3 | 4;

export type SettingType = 1 | 2 | 3;

export type ShopPackageRegistrationType = 1 | 2 | 3 | 4 | 5;

export type TEMPLATE_PRINTER = 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;
