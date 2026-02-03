/** Generate by swagger-axios-codegen */
/* eslint-disable */
// @ts-nocheck
import axiosStatic, { type AxiosInstance, type AxiosRequestConfig } from 'axios';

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

export interface IList<T> extends Array<T> { }
export interface List<T> extends Array<T> { }
export interface IDictionary<TValue> {
  [key: string]: TValue;
}
export interface Dictionary<TValue> extends IDictionary<TValue> { }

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

export interface AdminUserDTO {
  /**  */
  id?: string;

  /**  */
  login?: string;

  /**  */
  firstName?: string;

  /**  */
  lastName?: string;

  /**  */
  email?: string;

  /**  */
  imageUrl?: string;

  /**  */
  activated?: boolean;

  /**  */
  langKey?: string;

  /**  */
  createdBy?: string;

  /**  */
  createdDate?: Date;

  /**  */
  lastModifiedBy?: string;

  /**  */
  lastModifiedDate?: Date;

  /**  */
  authorities?: string[];
}

export interface WidgetWidthUpdateDto {
  /**  */
  widgetKey?: string;

  /**  */
  width?: number;
}

export interface CommonResultDtoUserSettingDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: UserSettingDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface UserSettingDto {
  /**  */
  id?: string;

  /**  */
  userId?: string;

  /**  */
  them?: EnumUserSettingDtoThem;

  /**  */
  widgets?: WidgetSettingDto[];
}

export interface WidgetSettingDto {
  /**  */
  key?: EnumWidgetSettingDtoKey;

  /**  */
  w?: number;

  /**  */
  h?: number;

  /**  */
  x?: number;

  /**  */
  y?: number;

  /**  */
  show?: boolean;

  /**  */
  isDeleted?: boolean;
}

export interface CommonResultDtoObject {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: object;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface BasePagedInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  isActive?: boolean;
}

export interface DateRangeDto {
  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;
}

export interface ExportPagedInput {
  /**  */
  title?: string;

  /**  */
  columnNames?: string[];

  /**  */
  otherFields?: object;
}

export interface BasePagedResultDtoObject {
  /**  */
  totalCount?: string;

  /**  */
  items?: object[];

  /**  */
  isGetAllItems?: boolean;
}

export interface UserLogPagedInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  userId?: string;

  /**  */
  endpoint?: string;

  /**  */
  success?: boolean;

  /**  */
  isActive?: boolean;
}

export interface BasePagedResultDtoUserLogDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: UserLogDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface UserLogDto {
  /**  */
  id?: string;

  /**  */
  userId?: string;

  /**  */
  action?: string;

  /**  */
  endpoint?: string;

  /**  */
  method?: string;

  /**  */
  ipAddress?: string;

  /**  */
  userAgent?: string;

  /**  */
  requestBody?: string;

  /**  */
  responseBody?: string;

  /**  */
  responseStatus?: number;

  /**  */
  timestamp?: Date;

  /**  */
  userName?: string;

  /**  */
  statusCode?: number;

  /**  */
  success?: boolean;

  /**  */
  duration?: string;
}

export interface AddressStand {
  /**  */
  postal?: string;

  /**  */
  level0?: string;

  /**  */
  level0_EN?: string;

  /**  */
  level1?: string;

  /**  */
  level1_EN?: string;

  /**  */
  level2?: string;

  /**  */
  level2_EN?: string;

  /**  */
  level2_prefix?: string;

  /**  */
  level2_prefix_EN?: string;

  /**  */
  level3?: string;

  /**  */
  level3_EN?: string;

  /**  */
  level3_prefix?: string;

  /**  */
  level3_prefix_EN?: string;
}

export interface AggregateCaseProperties {
  /**  */
  address?: AddressStand;
}

export interface CommonResultDtoReportTestSampleDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ReportTestSampleDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface GeoJsonPoint {
  /**  */
  x?: number;

  /**  */
  y?: number;

  /**  */
  coordinates?: number[];

  /**  */
  type?: string;
}

export interface ReportTestSampleDetailDto {
  /**  */
  id?: string;

  /**  */
  type?: EnumReportTestSampleDetailDtoType;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  properties?: AggregateCaseProperties;

  /**  */
  testSampleId?: string;

  /**  */
  level?: EnumReportTestSampleDetailDtoLevel;

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  approveUserName?: string;

  /**  */
  content?: string;

  /**  */
  d1SampleCount?: number;

  /**  */
  d2SampleCount?: number;

  /**  */
  d3SampleCount?: number;

  /**  */
  d4SampleCount?: number;

  /**  */
  totalSamples?: number;

  /**  */
  macElisaPositive?: number;

  /**  */
  macElisaTests?: number;

  /**  */
  pendingTypingSamples?: number;

  /**  */
  pendingMacElisaTests?: number;

  /**  */
  notes?: string;
}

export interface ReportTestSampleDto {
  /**  */
  id?: string;

  /**  */
  level?: EnumReportTestSampleDtoLevel;

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  week?: number;

  /**  */
  month?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  reportDetails?: ReportTestSampleDetailDto[];

  /**  */
  name?: string;
}

export interface ReportPagedInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  level?: EnumReportPagedInputDtoLevel;

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  regionId?: string;

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;

  /**  */
  hamletId?: string;

  /**  */
  regionCode?: string;

  /**  */
  provinceCode?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeCode?: string;

  /**  */
  hamletCode?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  isActive?: boolean;
}

export interface BasePagedResultDtoReportTestSampleDetailTotalViewDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: ReportTestSampleDetailTotalViewDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface ReportTestSampleDetailTotalViewDto {
  /**  */
  content?: string;

  /**  */
  d1SampleCount?: number;

  /**  */
  d2SampleCount?: number;

  /**  */
  d3SampleCount?: number;

  /**  */
  d4SampleCount?: number;

  /**  */
  totalSamples?: number;

  /**  */
  macElisaPositive?: number;

  /**  */
  macElisaTests?: number;

  /**  */
  pendingTypingSamples?: number;

  /**  */
  pendingMacElisaTests?: number;

  /**  */
  notes?: string;

  /**  */
  districtName?: string;

  /**  */
  addressId?: string;
}

export interface BasePagedResultDtoReportPagedViewTreeDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: ReportPagedViewTreeDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface ReportPagedViewTreeDto {
  /**  */
  id?: string;

  /**  */
  name?: string;

  /**  */
  code?: string;

  /**  */
  reportName?: string;

  /**  */
  reportDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  isLeaf?: boolean;

  /**  */
  level?: number;

  /**  */
  isLoaded?: boolean;

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  provinceCode?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeCode?: string;

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;

  /**  */
  totalNothing?: string;

  /**  */
  totalUpdating?: string;

  /**  */
  totalDone?: string;

  /**  */
  totalMax?: string;
}

export interface NotificationDto {
  /**  */
  id?: string;

  /**  */
  userId?: string;

  /**  */
  messageType?: NotificationTypeEnum;

  /**  */
  messageTitle?: string;

  /**  */
  messageBody?: string;

  /**  */
  messageDate?: Date;

  /**  */
  sendDate?: Date;

  /**  */
  status?: NotificationStatusEnum;

  /**  */
  provinceCode?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeCode?: string;

  /**  */
  toUsers?: NotificationToUserDto[];

  /**  */
  toUserIds?: string[];

  /**  */
  readStatus?: NotificationReadStatusEnum;

  /**  */
  userName?: string;

  /**  */
  isActivityMonitoring?: boolean;

  /**  */
  lstCommune?: string[];
}

export interface NotificationToUserDto {
  /**  */
  userId?: string;

  /**  */
  readStatus?: NotificationReadStatusEnum;
}

export interface CommonResultDtoNotificationDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: NotificationDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface CommonResultDtoBoolean {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: boolean;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface NotificationPagedInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  provinceCode?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeCode?: string;

  /**  */
  messageType?: NotificationTypeEnum;

  /**  */
  status?: NotificationStatusEnum;

  /**  */
  createUserId?: string;

  /**  */
  userId?: string;

  /**  */
  readStatus?: NotificationReadStatusEnum;

  /**  */
  isActive?: boolean;
}

export interface CounterByIsActivedItem {
  /**  */
  readStatus?: string;

  /**  */
  count?: string;
}

export interface CounterByIsActivedStatusDto {
  /**  */
  totalTrue?: string;

  /**  */
  totalFalse?: string;

  /**  */
  total?: string;

  /**  */
  items?: CounterByIsActivedItem[];
}

export interface BasePagedResultDtoNotificationDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: NotificationDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface CommonResultDtoBasePagedResultDtoNotificationDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: BasePagedResultDtoNotificationDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface CommonResultDtoReportSprayingCampaignDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ReportSprayingCampaignDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface ReportSprayingCampaignDetailDto {
  /**  */
  id?: string;

  /**  */
  type?: EnumReportSprayingCampaignDetailDtoType;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  properties?: AggregateCaseProperties;

  /**  */
  sprayingCampaignId?: string;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  approveUserName?: string;

  /**  */
  chemicalsUsed?: string;

  /**  */
  dilutionRatio?: string;

  /**  */
  sprayDosage?: number;

  /**  */
  aedesDensityBefore1st?: number;

  /**  */
  aedesDensityAfter1st?: number;

  /**  */
  aedesDensityAfter2nd?: number;

  /**  */
  densityReduction2Sprays?: number;

  /**  */
  householdsWithAedesBefore1st?: number;

  /**  */
  householdsWithAedesAfter1st?: number;

  /**  */
  householdsWithAedesAfter2nd?: number;

  /**  */
  householdReduction2Sprays?: number;

  /**  */
  notes?: string;
}

export interface ReportSprayingCampaignDto {
  /**  */
  id?: string;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  reportDetails?: ReportSprayingCampaignDetailDto[];

  /**  */
  name?: string;
}

export interface BasePagedResultDtoReportSprayingCampaignDetailDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: ReportSprayingCampaignDetailDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface BasePagedResultDtoReportPagedViewDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: ReportPagedViewDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface ReportPagedViewDto {
  /**  */
  id?: string;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  hamletName?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtName?: string;

  /**  */
  communeName?: string;

  /**  */
  name?: string;

  /**  */
  startDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  campaignType?: LarvaeCampaignTypeEnum;

  /**  */
  organization?: string;

  /**  */
  endDate?: Date;

  /**  */
  creationTime?: Date;
}

export interface RiskAssessmentQuestionDetailDto {
  /**  */
  answerCode?: string;

  /**  */
  answerName?: string;

  /**  */
  order?: number;

  /**  */
  point?: number;
}

export interface RiskAssessmentQuestionDto {
  /**  */
  id?: string;

  /**  */
  questionCode?: string;

  /**  */
  questionName?: string;

  /**  */
  questionType?: EnumRiskAssessmentQuestionDtoQuestionType;

  /**  */
  answers?: RiskAssessmentQuestionDetailDto[];

  /**  */
  isRequired?: boolean;

  /**  */
  order?: number;
}

export interface CommonResultDtoRiskAssessmentQuestionDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: RiskAssessmentQuestionDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface BasePagedResultDtoRiskAssessmentQuestionDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: RiskAssessmentQuestionDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface RiskAssessmentsDetailDto {
  /**  */
  questionCode?: string;

  /**  */
  answerCode?: string;

  /**  */
  answerValue?: string;

  /**  */
  point?: number;
}

export interface RiskAssessmentsDto {
  /**  */
  id?: string;

  /**  */
  answers?: RiskAssessmentsDetailDto[];
}

export interface CommonResultDtoRiskAssessmentsDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: RiskAssessmentsDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface CommonResultDtoRiskLevelEnum {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: EnumCommonResultDtoRiskLevelEnumData;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface RiskAssessmentsPagedInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  riskLevel?: EnumRiskAssessmentsPagedInputDtoRiskLevel;

  /**  */
  isMobile?: boolean;

  /**  */
  isActive?: boolean;
}

export interface BasePagedResultDtoRiskAssessmentPageViewDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: RiskAssessmentPageViewDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface RiskAssessmentPageViewDto {
  /**  */
  id?: string;

  /**  */
  assessmentDate?: Date;

  /**  */
  riskLevel?: EnumRiskAssessmentPageViewDtoRiskLevel;

  /**  */
  recommendation?: string;
}

export interface CommonResultDtoBasePagedResultDtoRiskAssessmentPageViewDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: BasePagedResultDtoRiskAssessmentPageViewDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface ManagedUserVM {
  /**  */
  id?: string;

  /**  */
  login?: string;

  /**  */
  firstName?: string;

  /**  */
  lastName?: string;

  /**  */
  email?: string;

  /**  */
  imageUrl?: string;

  /**  */
  activated?: boolean;

  /**  */
  langKey?: string;

  /**  */
  createdBy?: string;

  /**  */
  createdDate?: Date;

  /**  */
  lastModifiedBy?: string;

  /**  */
  lastModifiedDate?: Date;

  /**  */
  authorities?: string[];

  /**  */
  password?: string;
}

export interface UserGetPagedInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  userName?: string;

  /**  */
  isPublicUser?: boolean;

  /**  */
  isActive?: boolean;
}

export interface CounterByIsActiveResultSharedDto {
  /**  */
  total?: string;

  /**  */
  totalTrue?: string;

  /**  */
  totalFalse?: string;
}

export interface UserDto {
  /**  */
  id?: string;

  /**  */
  isActive?: boolean;

  /**  */
  userName?: string;

  /**  */
  email?: string;

  /**  */
  phoneNumber?: string;

  /**  */
  name?: string;

  /**  */
  passwordHash?: string;

  /**  */
  level?: string;

  /**  */
  isLockoutEnabled?: boolean;

  /**  */
  lockoutEnd?: Date;

  /**  */
  passwordResetCode?: string;

  /**  */
  accessFailedCount?: number;

  /**  */
  mustChangePassword?: boolean;

  /**  */
  changePasswordDateTime?: Date;

  /**  */
  listPermission?: string[];

  /**  */
  rawNewPwd?: string;

  /**  */
  userType?: UserTypeEnum;

  /**  */
  roleId?: string;

  /**  */
  roleName?: string;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  organization?: string;

  /**  */
  regionId?: string;

  /**  */
  regionCode?: string;

  /**  */
  regionName?: string;

  /**  */
  language?: LanguageEnum;

  /**  */
  previousPasswordHash?: string;

  /**  */
  locked?: boolean;
}

export interface ChangeStatusSharedDto {
  /**  */
  isActive?: boolean;

  /**  */
  id?: string;
}

export interface Author {
  /**  */
  userId?: string;

  /**  */
  userName?: string;

  /**  */
  fullName?: string;

  /**  */
  email?: string;

  /**  */
  phone?: string;
}

export interface ProjectInformationDto {
  /**  */
  id?: string;

  /**  */
  name?: string;

  /**  */
  imageUrl?: string;

  /**  */
  slug?: string;

  /**  */
  description?: string;

  /**  */
  content?: string;

  /**  */
  author?: Author;

  /**  */
  organization?: string;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  publishedDateTime?: Date;

  /**  */
  published?: boolean;

  /**  */
  isMain?: boolean;
}

export interface CommonResultDtoProjectInformationDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ProjectInformationDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface ProjectRelatedSearchInputDto {
  /**  */
  ignoreId?: string;

  /**  */
  filter?: string;

  /**  */
  pageSize?: number;
}

export interface CommonResultDtoListProjectInformationChildDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ProjectInformationChildDto[];

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface ProjectInformationChildDto {
  /**  */
  name?: string;

  /**  */
  slug?: string;

  /**  */
  imageUrl?: string;

  /**  */
  image?: string;

  /**  */
  author?: Author;

  /**  */
  description?: string;

  /**  */
  publishedDateTime?: Date;
}

export interface BasePagedResultDtoProjectInformationPageDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: ProjectInformationPageDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface ProjectInformationPageDto {
  /**  */
  id?: string;

  /**  */
  name?: string;

  /**  */
  imageUrl?: string;

  /**  */
  organization?: string;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  slug?: string;

  /**  */
  publishedDateTime?: Date;

  /**  */
  published?: boolean;

  /**  */
  isMain?: boolean;
}

export interface AttachmentPost {
  /**  */
  type?: EnumAttachmentPostType;

  /**  */
  url?: string;

  /**  */
  metadata?: MetadataAttachmentPost;
}

export interface Comment {
  /**  */
  id?: string;

  /**  */
  author?: Author;

  /**  */
  content?: string;

  /**  */
  createdAt?: Date;
}

export interface CommonResultDtoPostEntity {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: PostEntity;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface MetadataAttachmentPost {
  /**  */
  width?: number;

  /**  */
  height?: number;

  /**  */
  size?: string;

  /**  */
  format?: string;
}

export interface PostEntity {
  /**  */
  creationTime?: Date;

  /**  */
  creatorId?: string;

  /**  */
  lastModificationTime?: Date;

  /**  */
  lastModifierId?: string;

  /**  */
  deletionTime?: Date;

  /**  */
  isActive?: boolean;

  /**  */
  id?: string;

  /**  */
  imageUrl?: string;

  /**  */
  title?: string;

  /**  */
  description?: string;

  /**  */
  slug?: string;

  /**  */
  content?: string;

  /**  */
  author?: Author;

  /**  */
  tags?: string[];

  /**  */
  category?: string[];

  /**  */
  attachments?: AttachmentPost[];

  /**  */
  published?: boolean;

  /**  */
  publishedDateTime?: Date;

  /**  */
  views?: number;

  /**  */
  likes?: number;

  /**  */
  comments?: Comment[];

  /**  */
  approvalStatus?: EnumPostEntityApprovalStatus;

  /**  */
  rejectReason?: string;

  /**  */
  approvedDateTime?: Date;

  /**  */
  deleted?: boolean;
}

export interface PostDto {
  /**  */
  id?: string;

  /**  */
  title?: string;

  /**  */
  slug?: string;

  /**  */
  description?: string;

  /**  */
  imageUrl?: string;

  /**  */
  content?: string;

  /**  */
  author?: Author;

  /**  */
  tags?: string[];

  /**  */
  category?: string[];

  /**  */
  published?: boolean;

  /**  */
  views?: number;

  /**  */
  likes?: number;

  /**  */
  publishedDateTime?: Date;
}

export interface CommonResultDtoPostDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: PostDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface CategoryPostGroupDto {
  /**  */
  categorySlug?: string;

  /**  */
  categoryName?: string;

  /**  */
  posts?: PostBySlugChildDto[];
}

export interface CommonResultDtoPostLandingPageDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: PostLandingPageDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface PostBySlugChildDto {
  /**  */
  title?: string;

  /**  */
  slug?: string;

  /**  */
  imageUrl?: string;

  /**  */
  image?: string;

  /**  */
  description?: string;

  /**  */
  author?: Author;

  /**  */
  publishedDateTime?: Date;
}

export interface PostLandingPageDto {
  /**  */
  lstNew?: PostBySlugChildDto[];

  /**  */
  dynamicCategories?: CategoryPostGroupDto[];

  /**  */
  listProject?: ProjectInformationChildDto[];
}

export interface CommonResultDtoPostByViewsDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: PostByViewsDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface PostByViewsDto {
  /**  */
  postByViews?: PostBySlugChildDto[];

  /**  */
  postByNews?: PostBySlugChildDto[];
}

export interface PostPagedInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  category?: string;

  /**  */
  categorySlug?: string;

  /**  */
  tag?: string;

  /**  */
  published?: boolean;

  /**  */
  approvalStatus?: EnumPostPagedInputDtoApprovalStatus;

  /**  */
  isActive?: boolean;
}

export interface CommonResultDtoPostByCategorySlugDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: PostByCategorySlugDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface PostByCategorySlugDto {
  /**  */
  categoryName?: string;

  /**  */
  total?: string;

  /**  */
  posts?: PostBySlugChildDto[];

  /**  */
  approvalStatus?: EnumPostByCategorySlugDtoApprovalStatus;
}

export interface BasePagedResultDtoPostPostDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: PostPostDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface PostPostDto {
  /**  */
  id?: string;

  /**  */
  title?: string;

  /**  */
  tags?: string[];

  /**  */
  category?: string[];

  /**  */
  published?: boolean;

  /**  */
  slug?: string;

  /**  */
  imageUrl?: string;

  /**  */
  approvalStatus?: EnumPostPostDtoApprovalStatus;

  /**  */
  publishedDateTime?: Date;
}

export interface PostReportDto {
  /**  */
  id?: string;

  /**  */
  title?: string;

  /**  */
  slug?: string;

  /**  */
  description?: string;

  /**  */
  imageUrl?: string;

  /**  */
  content?: string;

  /**  */
  author?: Author;

  /**  */
  tags?: string[];

  /**  */
  category?: string[];

  /**  */
  published?: boolean;

  /**  */
  views?: number;

  /**  */
  likes?: number;

  /**  */
  publishedDateTime?: Date;

  /**  */
  approvalStatus?: EnumPostReportDtoApprovalStatus;

  /**  */
  rejectReason?: string;

  /**  */
  approvedDateTime?: Date;
}

export interface CommonResultDtoPostReportDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: PostReportDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface PostApprovalStatusDto {
  /**  */
  approvalStatus?: EnumPostApprovalStatusDtoApprovalStatus;

  /**  */
  rejectReason?: string;

  /**  */
  approvedDateTime?: Date;
}

export interface BasePagedResultDtoPostReportPagedDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: PostReportPagedDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface PostReportPagedDto {
  /**  */
  id?: string;

  /**  */
  title?: string;

  /**  */
  slug?: string;

  /**  */
  tags?: string[];

  /**  */
  category?: string[];

  /**  */
  published?: boolean;

  /**  */
  publishedDateTime?: Date;

  /**  */
  approvalStatus?: EnumPostReportPagedDtoApprovalStatus;

  /**  */
  rejectReason?: string;

  /**  */
  approvedDateTime?: Date;
}

export interface LinkPageDto {
  /**  */
  id?: string;

  /**  */
  title?: string;

  /**  */
  url?: string;

  /**  */
  imageUrl?: string;

  /**  */
  note?: string;

  /**  */
  published?: boolean;
}

export interface CommonResultDtoLinkPageDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: LinkPageDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface BasePagedResultDtoLinkPageDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: LinkPageDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface PostCategoryDto {
  /**  */
  id?: string;

  /**  */
  name?: string;

  /**  */
  slug?: string;

  /**  */
  description?: string;
}

export interface CommonResultDtoPostCategoryDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: PostCategoryDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface BasePagedResultDtoPostCategoryDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: PostCategoryDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface TestEmailDto {
  /**  */
  sendEmail?: string;

  /**  */
  testEmail?: string;

  /**  */
  userName?: string;

  /**  */
  sender?: string;

  /**  */
  host?: string;

  /**  */
  port?: string;

  /**  */
  password?: string;
}

export interface OutbreakVerifyInfoDto {
  /**  */
  statusVerify?: StatusVerifyOutbreakEnum;

  /**  */
  fullNameVerify?: string;

  /**  */
  positionVerify?: string;

  /**  */
  workUnitVerify?: string;

  /**  */
  phoneNumberVerify?: string;

  /**  */
  emailVerify?: string;

  /**  */
  resultVerify?: string;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  hamletId?: string;

  /**  */
  hamletCode?: string;

  /**  */
  hamletName?: string;

  /**  */
  code?: string;

  /**  */
  verificationDate?: Date;
}

export interface ChemicalSprayingActivities {
  /**  */
  date?: Date;

  /**  */
  time?: string;

  /**  */
  numberOfParticipants?: number;

  /**  */
  participants?: string;

  /**  */
  chemicalName?: string;

  /**  */
  chemicalNumber?: number;

  /**  */
  dilutionRatio?: string;

  /**  */
  nozzleHead?: number;

  /**  */
  sprayerSpeed?: string;

  /**  */
  nozzleDirection?: string;

  /**  */
  sprayTimePerHouse?: number;

  /**  */
  other?: string;
}

export interface ChemicalSprayingSurveyResult {
  /**  */
  timeBefore?: Date;

  /**  */
  timeAfter?: Date;

  /**  */
  houseHoldNumberBefore?: number;

  /**  */
  houseHoldNumberAfter?: number;

  /**  */
  houseHoldNumberPercent?: number;

  /**  */
  hiBefore?: number;

  /**  */
  hiAfter?: number;

  /**  */
  hiPercent?: number;

  /**  */
  diPercent?: number;

  /**  */
  diAfter?: number;

  /**  */
  diBefore?: number;
}

export interface CommonResultDtoOutbreakEntity {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: OutbreakEntity;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface FileNameAndTokenDto {
  /**  */
  name?: string;

  /**  */
  documentId?: string;
}

export interface LarvaeEradicationActivities {
  /**  */
  date?: Date;

  /**  */
  time?: string;

  /**  */
  numberOfParticipants?: number;

  /**  */
  participants?: string;

  /**  */
  equipment?: string;

  /**  */
  healthEducation?: string;

  /**  */
  measuresToKillLQ?: string;

  /**  */
  releaseFish?: string;

  /**  */
  other?: string;
}

export interface LarvaeSurveyResults {
  /**  */
  timeBefore?: Date;

  /**  */
  timeAfter?: Date;

  /**  */
  houseHoldNumberBefore?: number;

  /**  */
  houseHoldNumberAfter?: number;

  /**  */
  houseHoldNumberPercent?: number;

  /**  */
  biBefore?: number;

  /**  */
  biAfter?: number;

  /**  */
  biPercent?: number;

  /**  */
  hiBefore?: number;

  /**  */
  hiAfter?: number;

  /**  */
  hiPercent?: number;

  /**  */
  ciBefore?: number;

  /**  */
  ciAfter?: number;

  /**  */
  ciPercent?: number;

  /**  */
  comment?: string;
}

export interface OutbreakEntity {
  /**  */
  creationTime?: Date;

  /**  */
  creatorId?: string;

  /**  */
  lastModificationTime?: Date;

  /**  */
  lastModifierId?: string;

  /**  */
  deletionTime?: Date;

  /**  */
  isActive?: boolean;

  /**  */
  id?: string;

  /**  */
  type?: EnumOutbreakEntityType;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  code?: string;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  hamletId?: string;

  /**  */
  hamletCode?: string;

  /**  */
  hamletName?: string;

  /**  */
  totalCase?: number;

  /**  */
  informationDate?: Date;

  /**  */
  verificationDate?: Date;

  /**  */
  handlingStartDate?: Date;

  /**  */
  handlingEndDate?: Date;

  /**  */
  status?: StatusOutbreakEnum;

  /**  */
  statusVerify?: StatusVerifyOutbreakEnum;

  /**  */
  address?: string;

  /**  */
  verifyOutbreakInfo?: VerifyOutbreakInfo;

  /**  */
  larvaeEradicationActivities?: LarvaeEradicationActivities;

  /**  */
  chemicalSprayingActivities?: ChemicalSprayingActivities;

  /**  */
  larvaeSurveyResults?: LarvaeSurveyResults;

  /**  */
  chemicalSprayingSurveyResult?: ChemicalSprayingSurveyResult;

  /**  */
  documentIds?: string[];

  /**  */
  reportId?: string;

  /**  */
  reporter?: string;

  /**  */
  reportNote?: string;

  /**  */
  hasResponseReport?: boolean;

  /**  */
  files?: FileNameAndTokenDto[];

  /**  */
  fullNameVerify?: string;

  /**  */
  positionVerify?: string;

  /**  */
  workUnitVerify?: string;

  /**  */
  phoneNumberVerify?: string;

  /**  */
  emailVerify?: string;

  /**  */
  resultVerify?: string;

  /**  */
  isCreateManual?: boolean;

  /**  */
  deleted?: boolean;
}

export interface VerifyOutbreakInfo {
  /**  */
  deathCase?: boolean;

  /**  */
  severeDengueCase?: boolean;

  /**  */
  twoDengueCase?: boolean;

  /**  */
  denguePositiveCase?: boolean;

  /**  */
  larvaeEradication?: boolean;

  /**  */
  chemicalSpraying?: boolean;

  /**  */
  larvaeEradicationAndChemicalSpraying?: boolean;

  /**  */
  phaseHandle?: string;

  /**  */
  processingRadius?: number;

  /**  */
  processingArea?: number;

  /**  */
  houseHoldNumber?: number;

  /**  */
  schoolSpraying?: boolean;
}

export interface CommonResultDtoOutbreakDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: OutbreakDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface OutbreakDto {
  /**  */
  id?: string;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  code?: string;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  hamletId?: string;

  /**  */
  hamletCode?: string;

  /**  */
  hamletName?: string;

  /**  */
  totalCase?: number;

  /**  */
  informationDate?: Date;

  /**  */
  verificationDate?: Date;

  /**  */
  handlingStartDate?: Date;

  /**  */
  handlingEndDate?: Date;

  /**  */
  status?: StatusOutbreakEnum;

  /**  */
  address?: string;

  /**  */
  verifyOutbreakInfo?: VerifyOutbreakInfo;

  /**  */
  larvaeEradicationActivities?: LarvaeEradicationActivities;

  /**  */
  chemicalSprayingActivities?: ChemicalSprayingActivities;

  /**  */
  larvaeSurveyResults?: LarvaeSurveyResults;

  /**  */
  chemicalSprayingSurveyResult?: ChemicalSprayingSurveyResult;

  /**  */
  documentIds?: string[];

  /**  */
  files?: FileNameAndTokenDto[];

  /**  */
  isCreateManual?: boolean;
}

export interface InformationInputPagedDto {
  /**  */
  typeFilter?: TypeFilterDashboardEnum;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  regionId?: string;

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;

  /**  */
  forecastingPeriod?: number;
}

export interface InformationWeekChartDto {
  /**  */
  year?: number;

  /**  */
  week?: number;

  /**  */
  total?: number;

  /**  */
  normalCurve?: number;
}

export interface InformationMonthChartDto {
  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  total?: number;

  /**  */
  normalCurve?: number;
}

export interface FeatureDto {
  /**  */
  type?: EnumFeatureDtoType;

  /**  */
  geometryPoint?: GeoJsonPoint;

  /**  */
  geometryMultiPolygon?: GeoJsonMultiPolygon;

  /**  */
  geometryPolygon?: GeoJsonPolygon;

  /**  */
  properties?: FeatureProperties;
}

export interface FeatureProperties {
  /**  */
  address?: AddressStand;

  /**  */
  name?: string;

  /**  */
  code?: string;

  /**  */
  totalCases?: number;

  /**  */
  object?: object;
}

export interface GeoJsonLineString {
  /**  */
  type?: string;

  /**  */
  coordinates?: Point[];
}

export interface GeoJsonMultiPolygon {
  /**  */
  coordinates?: GeoJsonPolygon[];

  /**  */
  type?: string;
}

export interface GeoJsonPolygon {
  /**  */
  points?: Point[];

  /**  */
  coordinates?: GeoJsonLineString[];

  /**  */
  type?: string;
}

export interface InformationDigitalMapDto {
  /**  */
  listGeoJsonPoint?: FeatureDto[];

  /**  */
  listGeoJsonPolygon?: FeatureDto[];
}

export interface Point {
  /**  */
  x?: number;

  /**  */
  y?: number;
}

export interface OutbreakPageInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;

  /**  */
  hamletId?: string;

  /**  */
  status?: StatusOutbreakEnum;

  /**  */
  statusVerify?: StatusVerifyOutbreakEnum;

  /**  */
  rangeDateHandle?: DateRangeDto;

  /**  */
  isActive?: boolean;
}

export interface BasePagedResultDtoOutbreakPagedOutputDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: OutbreakPagedOutputDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface OutbreakPagedOutputDto {
  /**  */
  id?: string;

  /**  */
  code?: string;

  /**  */
  totalCase?: number;

  /**  */
  informationDate?: Date;

  /**  */
  verificationDate?: Date;

  /**  */
  handlingStartDate?: Date;

  /**  */
  handlingEndDate?: Date;

  /**  */
  status?: StatusOutbreakEnum;

  /**  */
  statusVerify?: StatusVerifyOutbreakEnum;

  /**  */
  address?: string;

  /**  */
  communeId?: string;

  /**  */
  verifyOutbreakInfo?: VerifyOutbreakInfo;

  /**  */
  provinceName?: string;

  /**  */
  fullNameVerify?: string;

  /**  */
  positionVerify?: string;

  /**  */
  workUnitVerify?: string;

  /**  */
  phoneNumberVerify?: string;

  /**  */
  emailVerify?: string;
}

export interface OutbreakReportDto {
  /**  */
  id?: string;

  /**  */
  informationDate?: Date;

  /**  */
  verificationDate?: Date;

  /**  */
  documentIds?: string[];

  /**  */
  reportNote?: string;
}

export interface CommonResultDtoOutbreakReportDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: OutbreakReportDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface OutbreakPagedReportOutputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;

  /**  */
  hasResponseReport?: boolean;

  /**  */
  isActive?: boolean;
}

export interface BasePagedResultDtoOutbreakReportDetailDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: OutbreakReportDetailDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface OutbreakReportDetailDto {
  /**  */
  id?: string;

  /**  */
  code?: string;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  totalCase?: number;

  /**  */
  informationDate?: Date;

  /**  */
  verificationDate?: Date;

  /**  */
  handlingStartDate?: Date;

  /**  */
  handlingEndDate?: Date;

  /**  */
  address?: string;

  /**  */
  reportNote?: string;

  /**  */
  documentIds?: string[];

  /**  */
  hasResponseReport?: boolean;

  /**  */
  status?: StatusOutbreakEnum;

  /**  */
  statusVerify?: StatusVerifyOutbreakEnum;
}

export interface CommonResultDtoNormalCurveDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: NormalCurveDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface NormalCurveDetail {
  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  value?: number;
}

export interface NormalCurveDto {
  /**  */
  id?: string;

  /**  */
  name?: string;

  /**  */
  curveType?: EnumNormalCurveDtoCurveType;

  /**  */
  curveTypeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  isActive?: boolean;

  /**  */
  details?: NormalCurveDetail[];
}

export interface NormalCurvePagingInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  curveType?: EnumNormalCurvePagingInputDtoCurveType;

  /**  */
  curveTypeReport?: TypeReportEnum;

  /**  */
  level?: UserTypeEnum;

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;

  /**  */
  createId?: string;

  /**  */
  year?: number;

  /**  */
  isActive?: boolean;
}

export interface BasePagedResultDtoNormalCurvePageOutputDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: NormalCurvePageOutputDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface NormalCurvePageOutputDto {
  /**  */
  id?: string;

  /**  */
  name?: string;

  /**  */
  curveSource?: EnumNormalCurvePageOutputDtoCurveSource;

  /**  */
  isActive?: boolean;

  /**  */
  creationTime?: Date;

  /**  */
  creatorId?: string;

  /**  */
  year?: number;
}

export interface UserInfoMobileDto {
  /**  */
  id?: string;

  /**  */
  fullName?: string;

  /**  */
  gender?: GenderEnum;

  /**  */
  birthday?: Date;

  /**  */
  phoneNumber?: string;

  /**  */
  email?: string;
}

export interface CommonResultDtoUserInfoMobileDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: UserInfoMobileDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface UserRegisterDto {
  /**  */
  username?: string;

  /**  */
  password?: string;
}

export interface CommonResultDtoJWTToken {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: JWTToken;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface JWTToken {
  /**  */
  accessToken?: string;

  /**  */
  refreshToken?: string;
}

export interface CommonResultDtoString {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: string;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface LarvaeSurveyHouseholdDetailDto {
  /**  */
  id?: string;

  /**  */
  type?: EnumLarvaeSurveyHouseholdDetailDtoType;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  properties?: AggregateCaseProperties;

  /**  */
  larvaeSurveyCampaignId?: string;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  hamletId?: string;

  /**  */
  hamletName?: string;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  no?: number;

  /**  */
  householdHeadName?: string;

  /**  */
  jarTotal?: number;

  /**  */
  jarPositive?: number;

  /**  */
  ceramicJarTotal?: number;

  /**  */
  ceramicJarPositive?: number;

  /**  */
  pondTankTotal?: number;

  /**  */
  pondTankPositive?: number;

  /**  */
  drumTotal?: number;

  /**  */
  drumPositive?: number;

  /**  */
  bucketCanTotal?: number;

  /**  */
  bucketCanPositive?: number;

  /**  */
  saucerTotal?: number;

  /**  */
  saucerPositive?: number;

  /**  */
  vaseTotal?: number;

  /**  */
  vasePositive?: number;

  /**  */
  miscTotal?: number;

  /**  */
  miscPositive?: number;

  /**  */
  note?: string;

  /**  */
  attachments?: string[];
}

export interface LarvaeSurveyHouseholdDto {
  /**  */
  id?: string;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  hamletId?: string;

  /**  */
  hamletName?: string;

  /**  */
  campaignType?: LarvaeCampaignTypeEnum;

  /**  */
  status?: StatusReportEnum;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  documentIds?: string[];

  /**  */
  files?: FileNameAndTokenDto[];

  /**  */
  surveyDetails?: LarvaeSurveyHouseholdDetailDto[];

  /**  */
  name?: string;
}

export interface CommonResultDtoLarvaeSurveyHouseholdDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: LarvaeSurveyHouseholdDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface BasePagedResultDtoReportPagedViewHouseDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: ReportPagedViewHouseDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface ReportPagedViewHouseDto {
  /**  */
  id?: string;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  hamletName?: string;

  /**  */
  provinceName?: string;

  /**  */
  communeName?: string;

  /**  */
  name?: string;

  /**  */
  startDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  campaignType?: LarvaeCampaignTypeEnum;

  /**  */
  endDate?: Date;

  /**  */
  creationTime?: Date;
}

export interface CommonResultDtoBasePagedResultDtoReportPagedViewHouseDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: BasePagedResultDtoReportPagedViewHouseDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface ReportOutbreakDetailDto {
  /**  */
  id?: string;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  properties?: AggregateCaseProperties;

  /**  */
  reportOutbreakId?: string;

  /**  */
  level?: EnumReportOutbreakDetailDtoLevel;

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  hamletId?: string;

  /**  */
  hamletName?: string;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  detection?: number;

  /**  */
  handle?: number;

  /**  */
  cumulativeDetection?: number;

  /**  */
  cumulativeHandle?: number;

  /**  */
  handlingPoint?: string;

  /**  */
  creatorUserName?: string;

  /**  */
  approveUserName?: string;
}

export interface ReportOutbreakDetailSummaryDto {
  /**  */
  detection?: number;

  /**  */
  handle?: number;

  /**  */
  cumulativeDetection?: number;

  /**  */
  cumulativeHandle?: number;

  /**  */
  handlingPoint?: string;
}

export interface ReportOutbreakSummaryDto {
  /**  */
  id?: string;

  /**  */
  level?: EnumReportOutbreakSummaryDtoLevel;

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  reportDetails?: ReportOutbreakDetailDto[];

  /**  */
  summary?: ReportOutbreakDetailSummaryDto;
}

export interface CommonResultDtoReportOutbreakSummaryDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ReportOutbreakSummaryDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface CommonResultDtoBasePagedResultDtoReportPagedViewDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: BasePagedResultDtoReportPagedViewDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface ReportCaseDetailDto {
  /**  */
  id?: string;

  /**  */
  type?: EnumReportCaseDetailDtoType;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  properties?: AggregateCaseProperties;

  /**  */
  reportCaseId?: string;

  /**  */
  totalWarningCase?: number;

  /**  */
  warningCaseUnder15?: number;

  /**  */
  cumulativeWarningCase?: number;

  /**  */
  totalDengueCase?: number;

  /**  */
  dengueCasesUnder15?: number;

  /**  */
  cumulativeDengueCase?: number;

  /**  */
  totalCase?: number;

  /**  */
  cumulativeCase?: number;

  /**  */
  totalDeath?: number;

  /**  */
  deathUnder15?: number;

  /**  */
  cumulativeDeath?: number;

  /**  */
  level?: EnumReportCaseDetailDtoLevel;

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;

  /**  */
  hamletId?: string;

  /**  */
  hamletName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  approveUserName?: string;
}

export interface ReportCaseDetailTotalDto {
  /**  */
  totalWarningCase?: number;

  /**  */
  warningCaseUnder15?: number;

  /**  */
  cumulativeWarningCase?: number;

  /**  */
  totalDengueCase?: number;

  /**  */
  dengueCasesUnder15?: number;

  /**  */
  cumulativeDengueCase?: number;

  /**  */
  totalCase?: number;

  /**  */
  cumulativeCase?: number;

  /**  */
  totalDeath?: number;

  /**  */
  deathUnder15?: number;

  /**  */
  cumulativeDeath?: number;
}

export interface ReportCaseSummaryDto {
  /**  */
  id?: string;

  /**  */
  level?: EnumReportCaseSummaryDtoLevel;

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  reportDetails?: ReportCaseDetailDto[];

  /**  */
  summaryDetail?: ReportCaseDetailTotalDto;

  /**  */
  name?: string;
}

export interface CommonResultDtoReportCaseSummaryDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ReportCaseSummaryDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface AddressDto {
  /**  */
  houseNumber?: string;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  hamletId?: string;

  /**  */
  hamletCode?: string;

  /**  */
  hamletName?: string;

  /**  */
  fullAddress?: string;
}

export interface DengueCaseVerifyInfoDto {
  /**  */
  status?: EnumDengueCaseVerifyInfoDtoStatus;

  /**  */
  fullNameVerify?: string;

  /**  */
  positionVerify?: string;

  /**  */
  workUnitVerify?: string;

  /**  */
  phoneNumberVerify?: string;

  /**  */
  emailVerify?: string;

  /**  */
  resultVerify?: string;

  /**  */
  fullName?: string;

  /**  */
  diseaseStartDate?: Date;

  /**  */
  permanentAddress?: AddressDto;
}

export interface CommonResultDtoDetailedCaseDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: DetailedCaseDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface DetailedCaseDto {
  /**  */
  id?: string;

  /**  */
  patientId?: string;

  /**  */
  fullName?: string;

  /**  */
  birthday?: Date;

  /**  */
  age?: number;

  /**  */
  jobId?: string;

  /**  */
  jobName?: string;

  /**  */
  addressWork?: string;

  /**  */
  ethnicId?: string;

  /**  */
  ethnicName?: string;

  /**  */
  gender?: GenderEnum;

  /**  */
  idCardNumber?: string;

  /**  */
  phoneNumber?: string;

  /**  */
  isExploited?: boolean;

  /**  */
  permanentAddress?: AddressDto;

  /**  */
  householdRegistrationAddress?: AddressDto;

  /**  */
  hospitalAdmissionDiagnosis?: string;

  /**  */
  hospitalAdmissionDiagnosisName?: string;

  /**  */
  hospitalDischargeDiagnosis?: string;

  /**  */
  hospitalDischargeDiagnosisName?: string;

  /**  */
  caseType?: EnumDetailedCaseDtoCaseType;

  /**  */
  currentStatus?: string;

  /**  */
  currentStatusName?: string;

  /**  */
  diseaseStartDate?: Date;

  /**  */
  hospitalizationDate?: Date;

  /**  */
  hospitalExitDate?: Date;

  /**  */
  isDeath?: boolean;

  /**  */
  deathDate?: Date;

  /**  */
  diagnosisCategory?: string;

  /**  */
  diagnosisCategoryName?: string;

  /**  */
  hasSampleCollected?: boolean;

  /**  */
  sampleResult?: SampleResultEnum;

  /**  */
  vaccineType?: string;

  /**  */
  vaccineTypeName?: string;

  /**  */
  comorbidity?: string;

  /**  */
  complicationDiagnosis?: string;

  /**  */
  healthcareHospital?: string;

  /**  */
  reportingHospital?: string;

  /**  */
  epidemiologicalHistory?: string;

  /**  */
  note?: string;

  /**  */
  reporter?: string;

  /**  */
  reporterPhoneNumber?: string;

  /**  */
  reportEmail?: string;

  /**  */
  organization?: string;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  reportDate?: Date;

  /**  */
  verifiedDate?: Date;

  /**  */
  status?: EnumDetailedCaseDtoStatus;
}

export interface DateRangeDateTime { }

export interface DetailCasePagingInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  fullName?: string;

  /**  */
  gender?: GenderEnum;

  /**  */
  idCardNumber?: string;

  /**  */
  hospitalAdmissionDiagnosis?: string;

  /**  */
  hospitalDischargeDiagnosis?: string;

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;

  /**  */
  hamletId?: string;

  /**  */
  dateRange?: DateRangeDateTime;

  /**  */
  outbreakId?: string;

  /**  */
  caseType?: EnumDetailCasePagingInputDtoCaseType;

  /**  */
  isActive?: boolean;
}

export interface BasePagedResultDtoDetailCasePageViewDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: DetailCasePageViewDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface DetailCasePageViewDto {
  /**  */
  id?: string;

  /**  */
  fullName?: string;

  /**  */
  hospitalAdmissionDiagnosisName?: string;

  /**  */
  hospitalDischargeDiagnosisName?: string;

  /**  */
  healthcareHospital?: string;

  /**  */
  reportingHospital?: string;

  /**  */
  diseaseStartDate?: Date;

  /**  */
  hospitalizationDate?: Date;

  /**  */
  hospitalExitDate?: Date;

  /**  */
  reportDate?: Date;

  /**  */
  verifiedDate?: Date;

  /**  */
  status?: EnumDetailCasePageViewDtoStatus;

  /**  */
  creatorId?: string;

  /**  */
  permanentAddress?: AddressDto;
}

export interface MediaActivityReportDto {
  /**  */
  id?: string;

  /**  */
  activityDate?: Date;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  type?: MediaActivityReportTypeEnum;

  /**  */
  mode?: MediaActivityReportModeEnum;

  /**  */
  notes?: string;
}

export interface CommonResultDtoMediaActivityReportDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: MediaActivityReportDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface MediaActivityReportPagedInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  type?: MediaActivityReportTypeEnum;

  /**  */
  mode?: MediaActivityReportModeEnum;

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;

  /**  */
  isActive?: boolean;
}

export interface BasePagedResultDtoMediaActivityReportDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: MediaActivityReportDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface SystemDictionaryDto {
  /**  */
  id?: string;

  /**  */
  dictionaryType?: DictionaryTypeEnum;

  /**  */
  code?: string;

  /**  */
  name?: string;

  /**  */
  nameEn?: string;

  /**  */
  notes?: string;

  /**  */
  orderNumber?: number;

  /**  */
  isActive?: boolean;
}

export interface CommonResultDtoSystemDictionaryDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: SystemDictionaryDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface SystemDictionaryPageInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  dictionaryType?: DictionaryTypeEnum;

  /**  */
  isActive?: boolean;
}

export interface CoordinateReferenceSystem {
  /**  */
  type?: EnumCoordinateReferenceSystemType;
}

export interface FeatureCollection {
  /**  */
  type?: string;

  /**  */
  properties?: object;

  /**  */
  geometry?: Geometry;
}

export interface Geometry {
  /**  */
  coordinateReferenceSystem?: CoordinateReferenceSystem;

  /**  */
  type?: EnumGeometryType;
}

export interface ProvinceDto {
  /**  */
  id?: string;

  /**  */
  code?: string;

  /**  */
  name?: string;

  /**  */
  nameEn?: string;

  /**  */
  fullName?: string;

  /**  */
  fullNameEn?: string;

  /**  */
  codeName?: string;

  /**  */
  administrativeUnitId?: number;

  /**  */
  administrativeRegionId?: number;

  /**  */
  latitude?: number;

  /**  */
  longitude?: number;

  /**  */
  totalHousehold?: number;

  /**  */
  totalPopulation?: number;

  /**  */
  populationDensity?: number;

  /**  */
  geometry?: any;
}

export interface RegionDto {
  /**  */
  id?: string;

  /**  */
  features?: FeatureCollection[];

  /**  */
  code?: string;

  /**  */
  name?: string;

  /**  */
  nameEn?: string;

  /**  */
  codeName?: string;

  /**  */
  provinces?: ProvinceDto[];
}

export interface CommonResultDtoRegionDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: RegionDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface CommonResultDtoProvinceDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ProvinceDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface HamletDto {
  /**  */
  id?: string;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  address?: object;

  /**  */
  code?: string;

  /**  */
  name?: string;

  /**  */
  nameEn?: string;

  /**  */
  fullName?: string;

  /**  */
  fullNameEn?: string;

  /**  */
  codeName?: string;

  /**  */
  fullCodeName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  administrativeUnitId?: number;

  /**  */
  totalHousehold?: number;

  /**  */
  totalPopulation?: number;

  /**  */
  populationDensity?: number;
}

export interface CommonResultDtoHamletDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: HamletDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface HamletPagedInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  provinceCode?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeId?: string;

  /**  */
  isActive?: boolean;
}

export interface DistrictDto {
  /**  */
  id?: string;

  /**  */
  code?: string;

  /**  */
  name?: string;

  /**  */
  nameEn?: string;

  /**  */
  fullName?: string;

  /**  */
  fullNameEn?: string;

  /**  */
  codeName?: string;

  /**  */
  fullCodeName?: string;

  /**  */
  administrativeUnitId?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  provinceCodeName?: string;

  /**  */
  latitude?: number;

  /**  */
  longitude?: number;

  /**  */
  totalHousehold?: number;

  /**  */
  totalPopulation?: number;

  /**  */
  populationDensity?: number;
}

export interface CommonResultDtoDistrictDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: DistrictDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface DistrictPageInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  provinceCode?: string;

  /**  */
  isActive?: boolean;
}

export interface CommuneDto {
  /**  */
  id?: string;

  /**  */
  code?: string;

  /**  */
  name?: string;

  /**  */
  nameEn?: string;

  /**  */
  fullName?: string;

  /**  */
  fullNameEn?: string;

  /**  */
  codeName?: string;

  /**  */
  fullCodeName?: string;

  /**  */
  administrativeUnitId?: number;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  districtCodeName?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  provinceCodeName?: string;

  /**  */
  latitude?: number;

  /**  */
  longitude?: number;

  /**  */
  totalHousehold?: number;

  /**  */
  totalPopulation?: number;

  /**  */
  populationDensity?: number;

  /**  */
  geometry?: any;
}

export interface CommonResultDtoCommuneDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: CommuneDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface CommunePageInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  provinceCode?: string;

  /**  */
  districtCode?: string;

  /**  */
  isActive?: boolean;
}

export interface LarvaeReportDto {
  /**  */
  id?: string;

  /**  */
  documentIds?: string[];

  /**  */
  executionDate?: Date;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  address?: string;

  /**  */
  note?: string;
}

export interface CommonResultDtoLarvaeReportDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: LarvaeReportDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface LarvaeReportPageInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  isSearchIsMobile?: boolean;

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;

  /**  */
  dateRange?: DateRangeDateTime;

  /**  */
  isActive?: boolean;
}

export interface BasePagedResultDtoLarvaeReportDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: LarvaeReportDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface CommonResultDtoBasePagedResultDtoLarvaeReportDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: BasePagedResultDtoLarvaeReportDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface CommonResultDtoReportLarvaeEradicationCampaignDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ReportLarvaeEradicationCampaignDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface ReportLarvaeCampaignDetailDto {
  /**  */
  id?: string;

  /**  */
  type?: EnumReportLarvaeCampaignDetailDtoType;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  properties?: AggregateCaseProperties;

  /**  */
  larvaeEradicationCampaignId?: string;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  approveUserName?: string;

  /**  */
  numberOfCommunes?: number;

  /**  */
  numberOfParticipants?: number;

  /**  */
  participantOfCommune?: number;

  /**  */
  participantOfStudent?: number;

  /**  */
  participantOfTeamLeader?: number;

  /**  */
  participantOfFemale?: number;

  /**  */
  participantOfYouthUnion?: number;

  /**  */
  participantOfOther?: number;

  /**  */
  numberOfNonParticipants?: number;

  /**  */
  numberParticipatingHouseholds?: number;

  /**  */
  budget?: string;

  /**  */
  cd2Household?: number;

  /**  */
  cd2HouseholdMoved?: number;

  /**  */
  cd2Banner?: number;

  /**  */
  cd2Flyer?: number;

  /**  */
  cd2Commitment?: number;

  /**  */
  cd2WaterHold?: number;

  /**  */
  cd2WaterHoldHaveLarvae?: number;

  /**  */
  cd2UseFish?: number;

  /**  */
  cd2Washing?: number;

  /**  */
  cd2UseCover?: number;

  /**  */
  cd2TrashCollection?: number;

  /**  */
  cd2UseOther?: number;

  /**  */
  cd2ChemicalSpraying?: LarvaeCampaignChemicalSprayingEnum;

  /**  */
  cd3InvestigationDate?: Date;

  /**  */
  cd3InvestigationHouseHold?: number;

  /**  */
  cd3BeforeBi?: number;

  /**  */
  cd3BeforeCi?: number;

  /**  */
  cd3BeforeHi?: number;

  /**  */
  cd3AfterBi?: number;

  /**  */
  cd3AfterCi?: number;

  /**  */
  cd3AfterHi?: number;

  /**  */
  cd3InvestigationLevel?: LevelReportLarvaeCampaignEnum;
}

export interface ReportLarvaeEradicationCampaignDto {
  /**  */
  id?: string;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  campaignType?: LarvaeCampaignTypeEnum;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  reportDetails?: ReportLarvaeCampaignDetailDto[];

  /**  */
  name?: string;
}

export interface ReportLarvaeCampaignPagedInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  level?: EnumReportLarvaeCampaignPagedInputDtoLevel;

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  regionId?: string;

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;

  /**  */
  hamletId?: string;

  /**  */
  regionCode?: string;

  /**  */
  provinceCode?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeCode?: string;

  /**  */
  hamletCode?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  mode?: LarvaeCampaignTemplateModeEnum;

  /**  */
  isActive?: boolean;
}

export interface BasePagedResultDtoReportLarvaeCampaignDetailDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: ReportLarvaeCampaignDetailDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface ReportLarvaeCampaignPrintByIdDto {
  /**  */
  mode?: LarvaeCampaignTemplateModeEnum;

  /**  */
  id?: string;
}

export interface CommonResultDtoReportVectorSummaryDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ReportVectorSummaryDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface ReportVectorDetailDto {
  /**  */
  id?: string;

  /**  */
  type?: EnumReportVectorDetailDtoType;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  properties?: AggregateCaseProperties;

  /**  */
  infectionVectorId?: string;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  creatorUserName?: string;

  /**  */
  approveUserName?: string;

  /**  */
  dateOfInvestigation?: Date;

  /**  */
  householdInvestigation?: number;

  /**  */
  aegyptiBILarvae?: number;

  /**  */
  alboBILarvae?: number;

  /**  */
  aegyptiHILarvae?: number;

  /**  */
  alboHILarvae?: number;

  /**  */
  aegyptiCILarvae?: number;

  /**  */
  alboCILarvae?: number;

  /**  */
  aegyptiLQLarvae?: number;

  /**  */
  alboLQLarvae?: number;

  /**  */
  aegyptiDIMosquito?: number;

  /**  */
  alboDIMosquito?: number;

  /**  */
  aegyptiHIMosquito?: number;

  /**  */
  alboHIMosquito?: number;

  /**  */
  calculatedAeBILarvae?: number;

  /**  */
  calculatedAeDIMosquito?: number;

  /**  */
  bi?: number;

  /**  */
  di?: number;
}

export interface ReportVectorSummaryDto {
  /**  */
  id?: string;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  creatorUserName?: string;

  /**  */
  reportDetails?: ReportVectorDetailDto[];

  /**  */
  name?: string;
}

export interface BasePagedResultDtoReportVectorDetailDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: ReportVectorDetailDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface InformationMonthInfectionChartDto {
  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  normalCurve?: number;

  /**  */
  bi?: number;

  /**  */
  di?: number;
}

export interface BasePagedResultDtoReportVectorSummaryPageViewDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: ReportVectorSummaryPageViewDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface ReportVectorSummaryPageViewDto {
  /**  */
  id?: string;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  creatorUserName?: string;

  /**  */
  reportDetails?: ReportVectorDetailDto[];

  /**  */
  name?: string;

  /**  */
  dateOfInvestigation?: Date;

  /**  */
  startDate?: Date;
}

export interface CommonResultDtoSeaweedFSUploadOutput {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: SeaweedFSUploadOutput;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface SeaweedFSUploadOutput {
  /**  */
  fileName?: string;

  /**  */
  fid?: string;

  /**  */
  fileSize?: string;

  /**  */
  documentId?: string;
}

export interface CommonResultDtoListMultiFileUploadOutputDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: MultiFileUploadOutputDto[];

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface MultiFileUploadOutputDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  id?: string;

  /**  */
  originalFileName?: string;

  /**  */
  originalFileSizeKb?: number;

  /**  */
  resizeFileSizeKb?: number;

  /**  */
  errorMessage?: string;
}

export interface DocumentViewDto {
  /**  */
  id?: string;

  /**  */
  name?: string;

  /**  */
  documentId?: string;

  /**  */
  folderId?: string;

  /**  */
  isPublic?: boolean;

  /**  */
  permissions?: ResourcePermissionDto[];

  /**  */
  userIds?: string[];

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;

  /**  */
  firstName?: string;

  /**  */
  extension?: string;
}

export interface ResourcePermissionDto {
  /**  */
  userId?: string;

  /**  */
  sharedAt?: Date;

  /**  */
  sharedBy?: string;
}

export interface CommonResultDtoDocumentViewDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: DocumentViewDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface FolderDocumentViewDto {
  /**  */
  id?: string;

  /**  */
  name?: string;

  /**  */
  isFolder?: boolean;

  /**  */
  type?: EnumFolderDocumentViewDtoType;

  /**  */
  sharedAt?: Date;

  /**  */
  sharedBy?: string;

  /**  */
  isOwner?: boolean;

  /**  */
  isPublic?: boolean;

  /**  */
  documentId?: string;

  /**  */
  sharedCount?: number;
}

export interface CommonResultDtoFolderDocumentViewDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: FolderDocumentViewDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface FileManageSearchInputDto {
  /**  */
  folderId?: string;

  /**  */
  filter?: string;

  /**  */
  fileType?: EnumFileManageSearchInputDtoFileType;
}

export interface CommonResultDtoListFolderDocumentViewDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: FolderDocumentViewDto[];

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface FolderDto {
  /**  */
  id?: string;

  /**  */
  name?: string;

  /**  */
  type?: EnumFolderDtoType;

  /**  */
  permissions?: ResourcePermissionDto[];

  /**  */
  userIds?: string[];

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;
}

export interface CommonResultDtoFolderDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: FolderDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface DocumentCreateDto {
  /**  */
  files?: DocumentCreateFileDto[];

  /**  */
  folderId?: string;

  /**  */
  isPublic?: boolean;

  /**  */
  userIds?: string[];
}

export interface DocumentCreateFileDto {
  /**  */
  documentId?: string;

  /**  */
  fileName?: string;
}

export interface CommonResultDtoDocumentCreateDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: DocumentCreateDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface DocumentDto {
  /**  */
  id?: string;

  /**  */
  name?: string;

  /**  */
  documentId?: string;

  /**  */
  folderId?: string;

  /**  */
  isPublic?: boolean;

  /**  */
  permissions?: ResourcePermissionDto[];

  /**  */
  userIds?: string[];

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  communeId?: string;
}

export interface CommonResultDtoDocumentDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: DocumentDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface FeedbackDto {
  /**  */
  id?: string;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  fullName?: string;

  /**  */
  feedbackDate?: Date;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  address?: string;

  /**  */
  content?: string;

  /**  */
  isRead?: boolean;

  /**  */
  documentIds?: string[];
}

export interface CommonResultDtoFeedbackDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: FeedbackDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface FeedbackPagedInputDto {
  /**  */
  filter?: string;

  /**  */
  sorting?: string;

  /**  */
  skipCount?: number;

  /**  */
  maxResultCount?: number;

  /**  */
  rangeDate?: DateRangeDto;

  /**  */
  export?: ExportPagedInput;

  /**  */
  provinceCode?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeCode?: string;

  /**  */
  isGetForMobile?: boolean;

  /**  */
  isActive?: boolean;
}

export interface BasePagedResultDtoFeedbackDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: FeedbackDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface CommonResultDtoBasePagedResultDtoFeedbackDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: BasePagedResultDtoFeedbackDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface DistrictData {
  /**  */
  fcode?: string;

  /**  */
  data?: WeatherData[];
}

export interface WeatherData {
  /**  */
  daily?: string;

  /**  */
  valid_time?: string;

  /**  */
  ws_avg?: number;

  /**  */
  t2m_avg?: number;

  /**  */
  rh_avg?: number;

  /**  */
  ws_max?: number;

  /**  */
  t2m_max?: number;

  /**  */
  rh_max?: number;

  /**  */
  ws_min?: number;

  /**  */
  t2m_min?: number;

  /**  */
  rh_min?: number;

  /**  */
  tp_accum?: number;
}

export interface WeatherDataDaily {
  /**  */
  fcode?: string;

  /**  */
  data?: DistrictData[];
}

export interface DistrictForecast {
  /**  */
  name?: string;

  /**  */
  fcode?: string;

  /**  */
  data?: Prediction[];
}

export interface ForecastInformationDigitalMapDto {
  /**  */
  listGeoJsonPolygon?: FeatureDto[];

  /**  */
  data?: DistrictForecast[];
}

export interface Prediction {
  /**  */
  forecast_horizon?: string;

  /**  */
  pred_date?: string;

  /**  */
  pred_case_mean?: number;

  /**  */
  pred_case_95lb?: number;

  /**  */
  pred_case_95ub?: number;

  /**  */
  hist_case_mean?: number;

  /**  */
  hist_case_std?: number;

  /**  */
  obs_cases?: number;

  /**  */
  population?: number;

  /**  */
  risk_abs?: number;

  /**  */
  risk_abs_prob?: number;

  /**  */
  risk_abs_value?: number;

  /**  */
  risk_zcore?: number;

  /**  */
  risk_zcore_prob?: number;

  /**  */
  risk_zcore_value?: number;

  /**  */
  high_risk_threshold?: number;

  /**  */
  medium_risk_threshold?: number;

  /**  */
  low_risk_threshold?: number;

  /**  */
  outbreak_risk_prob?: number;

  /**  */
  high_risk_prob?: number;

  /**  */
  medium_risk_prob?: number;

  /**  */
  low_risk_prob?: number;
}

export interface InterventionInputDto {
  /**  */
  intervention_date?: string;

  /**  */
  forecast_horizon?: number;

  /**  */
  method?: number;

  /**  */
  p_threshold?: number;

  /**  */
  t_threshold?: number;

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;
}

export interface BoundaryGeometryDto {
  /**  */
  coordinates?: object[];

  /**  */
  type?: string;
}

export interface ForecastIndicator {
  /**  */
  address?: string;

  /**  */
  fcode?: string;

  /**  */
  forecast_horizon?: number;

  /**  */
  high_risk_prob?: number;

  /**  */
  high_risk_threshold?: number;

  /**  */
  hist_case_mean?: number;

  /**  */
  hist_case_std?: number;

  /**  */
  low_risk_prob?: number;

  /**  */
  low_risk_threshold?: number;

  /**  */
  medium_risk_prob?: number;

  /**  */
  medium_risk_threshold?: number;

  /**  */
  obs_cases?: number;

  /**  */
  outbreak_risk_prob?: number;

  /**  */
  population?: number;

  /**  */
  pred_case_95lb?: number;

  /**  */
  pred_case_95ub?: number;

  /**  */
  pred_case_mean?: number;

  /**  */
  pred_date?: string;

  /**  */
  risk_abs?: number;

  /**  */
  risk_abs_prob?: number;

  /**  */
  risk_abs_value?: number;

  /**  */
  risk_zcore?: number;

  /**  */
  risk_zcore_prob?: number;

  /**  */
  risk_zcore_value?: number;
}

export interface InterventionOutputDto {
  /**  */
  type?: string;

  /**  */
  geometry?: BoundaryGeometryDto;

  /**  */
  properties?: ForecastIndicator;
}

export interface InterventionCommuneInputDto {
  /**  */
  end_year?: number;

  /**  */
  month?: number;

  /**  */
  start_year?: number;

  /**  */
  threshold?: number;

  /**  */
  fcodes?: string[];

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;
}

export interface InterventionCommuneOutputDto {
  /**  */
  type?: string;

  /**  */
  geometry?: BoundaryGeometryDto;

  /**  */
  properties?: InterventionCommuneProperties;
}

export interface InterventionCommuneProperties {
  /**  */
  cases?: number;

  /**  */
  dist_name?: string;

  /**  */
  fcode?: string;

  /**  */
  name?: string;

  /**  */
  prov_name?: string;
}

export interface RiskInputDto {
  /**  */
  end_date?: string;

  /**  */
  start_date?: string;

  /**  */
  forcast_horizon?: number;

  /**  */
  fcodes?: string[];

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;
}

export interface Forecast {
  /**  */
  issue_date?: string;

  /**  */
  data?: ForecastIndicator[];
}

export interface RickMapOutputDto {
  /**  */
  type?: string;

  /**  */
  geometry?: BoundaryGeometryDto;

  /**  */
  properties?: RickMapProperties;
}

export interface RickMapProperties {
  /**  */
  address?: AddressStand;

  /**  */
  administrative_level?: number;

  /**  */
  effective_date?: string;

  /**  */
  fcode?: string;

  /**  */
  fid?: number;

  /**  */
  forecast?: Forecast;
}

export interface RiskInputHistoryDto {
  /**  */
  end_date?: string;

  /**  */
  start_date?: string;

  /**  */
  forcast_horizon?: number;

  /**  */
  fcodes?: string[];

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;

  /**  */
  admin_level?: number;
}

export interface CasesInputDto {
  /**  */
  end_date?: string;

  /**  */
  start_date?: string;

  /**  */
  fcodes?: string[];

  /**  */
  provinceId?: string;

  /**  */
  districtId?: string;
}

export interface ForecastAddressFeature {
  /**  */
  type?: string;

  /**  */
  geometry?: BoundaryGeometryDto;

  /**  */
  properties?: ForecastAddressProperties;
}

export interface ForecastAddressProperties {
  /**  */
  fcode?: string;
}

export interface CommonResultDtoReportOutbreakSummaryImportTotalOutputDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ReportOutbreakSummaryImportTotalOutputDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface FileImportErrorDto {
  /**  */
  fileName?: string;

  /**  */
  error?: string;
}

export interface ReportOutbreakSummaryImportOutputDto {
  /**  */
  id?: string;

  /**  */
  level?: EnumReportOutbreakSummaryImportOutputDtoLevel;

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  reportDetails?: ReportOutbreakDetailDto[];

  /**  */
  summary?: ReportOutbreakDetailSummaryDto;

  /**  */
  error?: string;

  /**  */
  isValid?: boolean;
}

export interface ReportOutbreakSummaryImportTotalOutputDto {
  /**  */
  lstItems?: ReportOutbreakSummaryImportOutputDto[];

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  lstError?: FileImportErrorDto[];

  /**  */
  isValid?: boolean;
}

export interface BasePagedResultDtoReportOutbreakDetailTotalViewDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: ReportOutbreakDetailTotalViewDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface ReportOutbreakDetailTotalViewDto {
  /**  */
  detection?: number;

  /**  */
  handle?: number;

  /**  */
  cumulativeDetection?: number;

  /**  */
  cumulativeHandle?: number;

  /**  */
  handlingPoint?: string;

  /**  */
  name?: string;

  /**  */
  addressId?: string;

  /**  */
  isNotDone?: boolean;
}

export interface ReportTemplateInputDto {
  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  provinceCode?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeId?: string;
}

export interface CommonResultDtoReportLargeScaleSummaryDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ReportLargeScaleSummaryDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface LargeScaleEpidemicDetail {
  /**  */
  containmentTime?: Date;

  /**  */
  totalCommune?: number;

  /**  */
  totalHamlet?: number;

  /**  */
  totalHousehold?: number;

  /**  */
  totalMachines?: number;

  /**  */
  totalULV?: number;

  /**  */
  chemicalName?: string;

  /**  */
  fewUsed?: number;

  /**  */
  budget?: number;

  /**  */
  newCasesAfter14Days?: number;

  /**  */
  numberOrder?: number;
}

export interface ReportLargeScaleDetailDto {
  /**  */
  id?: string;

  /**  */
  type?: EnumReportLargeScaleDetailDtoType;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  properties?: AggregateCaseProperties;

  /**  */
  reportLargeScaleEpidemicId?: string;

  /**  */
  level?: EnumReportLargeScaleDetailDtoLevel;

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  hamletId?: string;

  /**  */
  hamletName?: string;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  approveUserName?: string;

  /**  */
  details?: LargeScaleEpidemicDetail[];

  /**  */
  summary?: LargeScaleEpidemicDetail;
}

export interface ReportLargeScaleSummaryDto {
  /**  */
  id?: string;

  /**  */
  level?: EnumReportLargeScaleSummaryDtoLevel;

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  week?: number;

  /**  */
  month?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  reportDetails?: ReportLargeScaleDetailDto[];

  /**  */
  summary?: LargeScaleEpidemicDetail[];
}

export interface CommonResultDtoReportCaseSummaryImportTotalOutputDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ReportCaseSummaryImportTotalOutputDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface ReportCaseSummaryImportOutputDto {
  /**  */
  id?: string;

  /**  */
  level?: EnumReportCaseSummaryImportOutputDtoLevel;

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  status?: StatusReportEnum;

  /**  */
  startDate?: Date;

  /**  */
  endDate?: Date;

  /**  */
  creatorUserName?: string;

  /**  */
  reportDetails?: ReportCaseDetailDto[];

  /**  */
  summaryDetail?: ReportCaseDetailTotalDto;

  /**  */
  name?: string;

  /**  */
  error?: string;

  /**  */
  isValid?: boolean;
}

export interface ReportCaseSummaryImportTotalOutputDto {
  /**  */
  lstItems?: ReportCaseSummaryImportOutputDto[];

  /**  */
  typeReport?: TypeReportEnum;

  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  week?: number;

  /**  */
  lstError?: FileImportErrorDto[];

  /**  */
  isValid?: boolean;
}

export interface BasePagedResultDtoReportCaseDetailTotalViewDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: ReportCaseDetailTotalViewDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface ReportCaseDetailTotalViewDto {
  /**  */
  totalWarningCase?: number;

  /**  */
  warningCaseUnder15?: number;

  /**  */
  cumulativeWarningCase?: number;

  /**  */
  totalDengueCase?: number;

  /**  */
  dengueCasesUnder15?: number;

  /**  */
  cumulativeDengueCase?: number;

  /**  */
  totalCase?: number;

  /**  */
  cumulativeCase?: number;

  /**  */
  totalDeath?: number;

  /**  */
  deathUnder15?: number;

  /**  */
  cumulativeDeath?: number;

  /**  */
  name?: string;

  /**  */
  addressId?: string;

  /**  */
  month?: number;

  /**  */
  isNotDone?: boolean;
}

export interface CommonResultDtoDetailedCaseImportOutputDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: DetailedCaseImportOutputDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface DetailedCaseImportDto {
  /**  */
  patientId?: string;

  /**  */
  fullName?: string;

  /**  */
  birthday?: Date;

  /**  */
  age?: number;

  /**  */
  jobId?: string;

  /**  */
  addressWork?: string;

  /**  */
  ethnicId?: string;

  /**  */
  gender?: GenderEnum;

  /**  */
  idCardNumber?: string;

  /**  */
  phoneNumber?: string;

  /**  */
  isExploited?: boolean;

  /**  */
  permanentAddress?: AddressDto;

  /**  */
  householdRegistrationAddress?: AddressDto;

  /**  */
  hospitalAdmissionDiagnosis?: string;

  /**  */
  hospitalDischargeDiagnosis?: string;

  /**  */
  currentStatus?: string;

  /**  */
  diseaseStartDate?: Date;

  /**  */
  hospitalizationDate?: Date;

  /**  */
  hospitalExitDate?: Date;

  /**  */
  isDeath?: boolean;

  /**  */
  deathDate?: Date;

  /**  */
  diagnosisCategory?: string;

  /**  */
  hasSampleCollected?: boolean;

  /**  */
  sampleResult?: SampleResultEnum;

  /**  */
  vaccineType?: string;

  /**  */
  comorbidity?: string;

  /**  */
  complicationDiagnosis?: string;

  /**  */
  healthcareHospital?: string;

  /**  */
  reportingHospital?: string;

  /**  */
  epidemiologicalHistory?: string;

  /**  */
  note?: string;

  /**  */
  reporter?: string;

  /**  */
  reporterPhoneNumber?: string;

  /**  */
  reportEmail?: string;

  /**  */
  organization?: string;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  status?: EnumDetailedCaseImportDtoStatus;

  /**  */
  reportDate?: Date;

  /**  */
  listError?: string[];

  /**  */
  isValid?: boolean;

  /**  */
  strError?: string;
}

export interface DetailedCaseImportOutputDto {
  /**  */
  listData?: DetailedCaseImportDto[];
}

export interface CommonResultDtoListDetailedCaseImportDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: DetailedCaseImportDto[];

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface VectorByYearDashboardChartDto {
  /**  */
  name?: number;

  /**  */
  lqbi?: number;

  /**  */
  lqci?: number;

  /**  */
  lqhi?: number;

  /**  */
  mdi?: number;

  /**  */
  mhi?: number;
}

export interface VectorByMonthDashboardChartDto {
  /**  */
  month?: number;

  /**  */
  name?: string;

  /**  */
  larvae?: number;

  /**  */
  mosquito?: number;
}

export interface InformationCardDashboardDto {
  /**  */
  casesWeek?: number;

  /**  */
  casesMonth?: number;

  /**  */
  severeCasesWeek?: number;

  /**  */
  deathsWeek?: number;

  /**  */
  casesPer100k?: number;

  /**  */
  casesTotal?: number;

  /**  */
  casesUnder15Total?: number;

  /**  */
  casesWarningTotal?: number;

  /**  */
  interventionOutbreaks?: number;

  /**  */
  totalOutbreaks?: number;

  /**  */
  localitiesWithOutbreaks?: number;

  /**  */
  casesWeekCurrent?: number;

  /**  */
  casesMonthCurrent?: number;

  /**  */
  severeCasesWeekCurrent?: number;

  /**  */
  deathsWeekCurrent?: number;
}

export interface CasebyMonthDashboardChartDto {
  /**  */
  year?: number;

  /**  */
  month?: number;

  /**  */
  dv1?: number;

  /**  */
  dv2?: number;

  /**  */
  dv3?: number;

  /**  */
  dv4?: number;
}

export interface OutbreakDashboardChartDto {
  /**  */
  addressId?: string;

  /**  */
  addressName?: string;

  /**  */
  pending?: number;

  /**  */
  inProgress?: number;

  /**  */
  completed?: number;
}

export interface EpidemicDashboardChartData {
  /**  */
  addressId?: string;

  /**  */
  addressName?: string;

  /**  */
  totalCases?: number;

  /**  */
  totalCasesUnder15?: number;

  /**  */
  severeCases?: number;

  /**  */
  deaths?: number;

  /**  */
  cumulativeCases?: number;

  /**  */
  referenceCumulativeCases?: number;

  /**  */
  outbreakHandle?: number;

  /**  */
  outbreakDetection?: number;
}

export interface CaseDashboardChartDto {
  /**  */
  addressId?: string;

  /**  */
  addressName?: string;

  /**  */
  totalWarningCase?: number;

  /**  */
  totalDengueCase?: number;

  /**  */
  totalDeath?: number;
}

export interface Authority {
  /**  */
  name?: string;
}

export interface LoginVM {
  /**  */
  username?: string;

  /**  */
  password?: string;

  /**  */
  rememberMe?: boolean;
}

export interface CommonResultDtoUserDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: UserDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface AddressFilterDto {
  /**  */
  provinceCode?: string;

  /**  */
  districtCode?: string;

  /**  */
  communeCode?: string;
}

export interface ComboOptionDto {
  /**  */
  value?: object;

  /**  */
  displayName?: string;

  /**  */
  rawDisplayName?: string;

  /**  */
  data?: object;
}

export interface PasswordChangeDTO {
  /**  */
  currentPassword?: string;

  /**  */
  newPassword?: string;

  /**  */
  repeatPassword?: string;
}

export interface ChangePasswordByAdminDto {
  /**  */
  id?: string;

  /**  */
  rawNewPwd?: string;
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
  listPermission?: string[];

  /**  */
  isActive?: boolean;
}

export interface CommonResultDtoRoleDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: RoleDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface ResetPasswordInitDto {
  /**  */
  userName?: string;

  /**  */
  email?: string;
}

export interface ResetPasswordVM {
  /**  */
  key?: string;

  /**  */
  newPassword?: string;

  /**  */
  email?: string;
}

export interface LoginQrCodeDto {
  /**  */
  username?: string;

  /**  */
  key?: string;
}

export interface User {
  /**  */
  createdBy?: string;

  /**  */
  createdDate?: Date;

  /**  */
  lastModifiedBy?: string;

  /**  */
  lastModifiedDate?: Date;

  /**  */
  id?: string;

  /**  */
  login?: string;

  /**  */
  firstName?: string;

  /**  */
  lastName?: string;

  /**  */
  email?: string;

  /**  */
  activated?: boolean;

  /**  */
  langKey?: string;

  /**  */
  imageUrl?: string;

  /**  */
  resetDate?: Date;
}

export interface ActivityMonitoringViewDto {
  /**  */
  communeId?: string;

  /**  */
  communeName?: string;

  /**  */
  fullName?: string;

  /**  */
  notSend?: number;

  /**  */
  totalMustSend?: number;

  /**  */
  content?: string[];

  /**  */
  reportCase?: boolean;

  /**  */
  reportOutbreak?: boolean;

  /**  */
  reportLargeScale?: boolean;

  /**  */
  reportVecto?: boolean;

  /**  */
  reportLarvae?: boolean;

  /**  */
  reportSpraying?: boolean;

  /**  */
  isChecked?: boolean;
}

export interface BasePagedResultDtoActivityMonitoringViewDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: ActivityMonitoringViewDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface ActivityMonitoringInterventionViewDto {
  /**  */
  communeId?: string;

  /**  */
  communeName?: string;

  /**  */
  fullName?: string;

  /**  */
  content?: NotInterveneOutBreakDto[];

  /**  */
  isChecked?: boolean;
}

export interface BasePagedResultDtoActivityMonitoringInterventionViewDto {
  /**  */
  totalCount?: string;

  /**  */
  items?: ActivityMonitoringInterventionViewDto[];

  /**  */
  isGetAllItems?: boolean;
}

export interface NotInterveneOutBreakDto {
  /**  */
  id?: string;

  /**  */
  code?: string;

  /**  */
  hamletName?: string;

  /**  */
  totalCase?: number;

  /**  */
  informationDate?: Date;
}

export interface KeyAndPasswordVM {
  /**  */
  key?: string;

  /**  */
  newPassword?: string;
}

export interface UserDTO {
  /**  */
  id?: string;

  /**  */
  login?: string;
}

export interface CommonResultDtoUserLogDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: UserLogDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface CommonResultDtoNotificationHeaderDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: NotificationHeaderDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface NotificationHeaderDto {
  /**  */
  notifications?: NotificationUserDto[];

  /**  */
  totalNew?: string;
}

export interface NotificationUserDto {
  /**  */
  messageType?: NotificationTypeEnum;

  /**  */
  messageTitle?: string;

  /**  */
  messageBody?: string;

  /**  */
  messageDate?: Date;

  /**  */
  sendDate?: Date;

  /**  */
  readStatus?: NotificationReadStatusEnum;

  /**  */
  id?: string;
}

export interface CommonResultDtoListRiskAssessmentQuestionDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: RiskAssessmentQuestionDto[];

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface RiskAssessmentDetailDto {
  /**  */
  assessmentDate?: Date;

  /**  */
  riskLevel?: EnumRiskAssessmentDetailDtoRiskLevel;

  /**  */
  recommendation?: string;

  /**  */
  answers?: RiskAssessmentsDetailDto[];

  /**  */
  questions?: RiskAssessmentQuestionViewDto[];
}

export interface RiskAssessmentQuestionViewDto {
  /**  */
  questionCode?: string;

  /**  */
  questionName?: string;

  /**  */
  questionType?: EnumRiskAssessmentQuestionViewDtoQuestionType;

  /**  */
  answers?: RiskAssessmentQuestionDetailDto[];

  /**  */
  isRequired?: boolean;

  /**  */
  order?: number;

  /**  */
  answerValue?: string;
}

export interface CommonResultDtoRiskAssessmentDetailDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: RiskAssessmentDetailDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface CommonResultDtoProjectInformationAndRelatedDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ProjectInformationAndRelatedDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface ProjectInformationAndRelatedDto {
  /**  */
  main?: ProjectInformationDto;

  /**  */
  lstRelated?: ProjectInformationChildDto[];
}

export interface CommonResultDtoInteger {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: number;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface CommonResultDtoPostBySlugDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: PostBySlugDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface PostBySlugDto {
  /**  */
  post?: PostDto;

  /**  */
  postByTags?: PostBySlugChildDto[];

  /**  */
  approvalStatus?: EnumPostBySlugDtoApprovalStatus;
}

export interface CommonResultDtoOutbreakVerifyInfoDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: OutbreakVerifyInfoDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface DetailCaseProperties {
  /**  */
  creationTime?: Date;

  /**  */
  creatorId?: string;

  /**  */
  lastModificationTime?: Date;

  /**  */
  lastModifierId?: string;

  /**  */
  deletionTime?: Date;

  /**  */
  isActive?: boolean;

  /**  */
  address?: AddressStand;

  /**  */
  deleted?: boolean;
}

export interface DetailCaseViewDto {
  /**  */
  id?: string;

  /**  */
  patientId?: string;

  /**  */
  fullName?: string;

  /**  */
  birthday?: Date;

  /**  */
  age?: number;

  /**  */
  jobId?: string;

  /**  */
  jobName?: string;

  /**  */
  addressWork?: string;

  /**  */
  ethnicId?: string;

  /**  */
  ethnicName?: string;

  /**  */
  gender?: GenderEnum;

  /**  */
  idCardNumber?: string;

  /**  */
  phoneNumber?: string;

  /**  */
  isExploited?: boolean;

  /**  */
  permanentAddress?: AddressDto;

  /**  */
  householdRegistrationAddress?: AddressDto;

  /**  */
  hospitalAdmissionDiagnosis?: string;

  /**  */
  hospitalAdmissionDiagnosisName?: string;

  /**  */
  hospitalDischargeDiagnosis?: string;

  /**  */
  hospitalDischargeDiagnosisName?: string;

  /**  */
  caseType?: EnumDetailCaseViewDtoCaseType;

  /**  */
  currentStatus?: string;

  /**  */
  currentStatusName?: string;

  /**  */
  diseaseStartDate?: Date;

  /**  */
  hospitalizationDate?: Date;

  /**  */
  hospitalExitDate?: Date;

  /**  */
  isDeath?: boolean;

  /**  */
  deathDate?: Date;

  /**  */
  diagnosisCategory?: string;

  /**  */
  diagnosisCategoryName?: string;

  /**  */
  hasSampleCollected?: boolean;

  /**  */
  sampleResult?: SampleResultEnum;

  /**  */
  vaccineType?: string;

  /**  */
  vaccineTypeName?: string;

  /**  */
  comorbidity?: string;

  /**  */
  complicationDiagnosis?: string;

  /**  */
  healthcareHospital?: string;

  /**  */
  reportingHospital?: string;

  /**  */
  epidemiologicalHistory?: string;

  /**  */
  note?: string;

  /**  */
  reporter?: string;

  /**  */
  reporterPhoneNumber?: string;

  /**  */
  reportEmail?: string;

  /**  */
  organization?: string;

  /**  */
  geometry?: GeoJsonPoint;

  /**  */
  reportDate?: Date;

  /**  */
  verifiedDate?: Date;

  /**  */
  status?: EnumDetailCaseViewDtoStatus;

  /**  */
  code?: string;

  /**  */
  creatorId?: string;

  /**  */
  properties?: DetailCaseProperties;
}

export interface CommonResultDtoDetailCaseViewDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: DetailCaseViewDto;

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface CommonResultDtoListComboOptionDto {
  /**  */
  isSuccessful?: boolean;

  /**  */
  data?: ComboOptionDto[];

  /**  */
  code?: string;

  /**  */
  notifyMessage?: string;

  /**  */
  errorMessage?: string;

  /**  */
  errorData?: object;

  /**  */
  additionalProperties?: object;

  /**  */
  errorTranslate?: string;
}

export interface CaptchaDto {
  /**  */
  captchaId?: string;

  /**  */
  captchaImgBase64?: string;
}

export interface AppBootstrapDto {
  /**  */
  user?: UserInformationDto;

  /**  */
  theme?: EnumAppBootstrapDtoTheme;

  /**  */
  isLogined?: boolean;
}

export interface UserInformationDto {
  /**  */
  id?: string;

  /**  */
  username?: string;

  /**  */
  level?: string;

  /**  */
  email?: string;

  /**  */
  phoneNumber?: string;

  /**  */
  name?: string;

  /**  */
  fullName?: string;

  /**  */
  userType?: UserTypeEnum;

  /**  */
  birthday?: Date;

  /**  */
  gender?: GenderEnum;

  /**  */
  provinceId?: string;

  /**  */
  provinceCode?: string;

  /**  */
  provinceName?: string;

  /**  */
  districtId?: string;

  /**  */
  districtCode?: string;

  /**  */
  districtName?: string;

  /**  */
  communeId?: string;

  /**  */
  communeCode?: string;

  /**  */
  communeName?: string;

  /**  */
  organization?: string;

  /**  */
  listPermission?: string[];

  /**  */
  latitude?: number;

  /**  */
  longitude?: number;

  /**  */
  regionId?: string;

  /**  */
  regionCode?: string;

  /**  */
  regionName?: string;

  /**  */
  language?: LanguageEnum;

  /**  */
  isSuperAdmin?: boolean;
}
export enum EnumUserSettingDtoThem {
  'LIGHT' = 'LIGHT',
  'DARK' = 'DARK'
}
export enum EnumWidgetSettingDtoKey {
  'CASE_DASHBOARD' = 'CASE_DASHBOARD',
  'OUTBREAK' = 'OUTBREAK',
  'CASE_WEEK' = 'CASE_WEEK',
  'CASE_AGE' = 'CASE_AGE',
  'CASE_MONTH' = 'CASE_MONTH',
  'CASE_POSITION_WEEK' = 'CASE_POSITION_WEEK',
  'OUTBREAK_WEEK' = 'OUTBREAK_WEEK',
  'CASE_POSITION_MONTH' = 'CASE_POSITION_MONTH',
  'OUTBREAK_MONTH' = 'OUTBREAK_MONTH',
  'VECTOR_MONTH' = 'VECTOR_MONTH',
  'CASE_MONTH_STACKED' = 'CASE_MONTH_STACKED',
  'BUG_MONTH' = 'BUG_MONTH',
  'CASE_MONTH_LINE' = 'CASE_MONTH_LINE',
  'BUG_MONTH_LINE' = 'BUG_MONTH_LINE',
  'CASE_MONTH_GROUPED' = 'CASE_MONTH_GROUPED',
  'BUG_MONTH_ANTI' = 'BUG_MONTH_ANTI',
  'CASE_MONTH_HEATMAP' = 'CASE_MONTH_HEATMAP',
  'BUG_MONTH_RELATION' = 'BUG_MONTH_RELATION'
}
export enum EnumReportTestSampleDetailDtoType {
  'FeatureCollection' = 'FeatureCollection',
  'Feature' = 'Feature'
}
export enum EnumReportTestSampleDetailDtoLevel {
  'COUNTRY' = 'COUNTRY',
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum EnumReportTestSampleDtoLevel {
  'COUNTRY' = 'COUNTRY',
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum StatusReportEnum {
  'UPDATED' = 'UPDATED',
  'UPDATING' = 'UPDATING',
  'NOT_UPDATED' = 'NOT_UPDATED'
}

export enum TypeReportEnum {
  'MONTH' = 'MONTH',
  'WEEK' = 'WEEK'
}
export enum EnumReportPagedInputDtoLevel {
  'COUNTRY' = 'COUNTRY',
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum NotificationReadStatusEnum {
  'READ' = 'READ',
  'NEW' = 'NEW'
}

export enum NotificationStatusEnum {
  'SENT' = 'SENT',
  'CREATED' = 'CREATED'
}

export enum NotificationTypeEnum {
  'OUTBREAK' = 'OUTBREAK',
  'INFOMATION' = 'INFOMATION',
  'CAMPAIGN' = 'CAMPAIGN'
}
export enum EnumReportSprayingCampaignDetailDtoType {
  'FeatureCollection' = 'FeatureCollection',
  'Feature' = 'Feature'
}
export enum LarvaeCampaignTypeEnum {
  'REGULAR' = 'REGULAR',
  'SPECIFIED' = 'SPECIFIED'
}
export enum EnumRiskAssessmentQuestionDtoQuestionType {
  'SINGLE_CHOICE' = 'SINGLE_CHOICE',
  'TEXT' = 'TEXT',
  'NUMBER' = 'NUMBER',
  'BOOLEAN' = 'BOOLEAN'
}
export enum EnumCommonResultDtoRiskLevelEnumData {
  'LOW' = 'LOW',
  'MEDIUM' = 'MEDIUM',
  'HIGH' = 'HIGH',
  'CRITICAL' = 'CRITICAL'
}
export enum EnumRiskAssessmentsPagedInputDtoRiskLevel {
  'LOW' = 'LOW',
  'MEDIUM' = 'MEDIUM',
  'HIGH' = 'HIGH',
  'CRITICAL' = 'CRITICAL'
}
export enum EnumRiskAssessmentPageViewDtoRiskLevel {
  'LOW' = 'LOW',
  'MEDIUM' = 'MEDIUM',
  'HIGH' = 'HIGH',
  'CRITICAL' = 'CRITICAL'
}
export enum LanguageEnum {
  'VI' = 'VI',
  'EN' = 'EN'
}

export enum UserTypeEnum {
  'COUNTRY' = 'COUNTRY',
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum EnumAttachmentPostType {
  'IMAGE' = 'IMAGE',
  'AUDIO' = 'AUDIO',
  'VIDEO' = 'VIDEO',
  'FILE' = 'FILE',
  'OTHER' = 'OTHER'
}
export enum EnumPostEntityApprovalStatus {
  'PENDING' = 'PENDING',
  'APPROVED' = 'APPROVED',
  'REJECTED' = 'REJECTED'
}
export enum EnumPostPagedInputDtoApprovalStatus {
  'PENDING' = 'PENDING',
  'APPROVED' = 'APPROVED',
  'REJECTED' = 'REJECTED'
}
export enum EnumPostByCategorySlugDtoApprovalStatus {
  'PENDING' = 'PENDING',
  'APPROVED' = 'APPROVED',
  'REJECTED' = 'REJECTED'
}
export enum EnumPostPostDtoApprovalStatus {
  'PENDING' = 'PENDING',
  'APPROVED' = 'APPROVED',
  'REJECTED' = 'REJECTED'
}
export enum EnumPostReportDtoApprovalStatus {
  'PENDING' = 'PENDING',
  'APPROVED' = 'APPROVED',
  'REJECTED' = 'REJECTED'
}
export enum EnumPostApprovalStatusDtoApprovalStatus {
  'PENDING' = 'PENDING',
  'APPROVED' = 'APPROVED',
  'REJECTED' = 'REJECTED'
}
export enum EnumPostReportPagedDtoApprovalStatus {
  'PENDING' = 'PENDING',
  'APPROVED' = 'APPROVED',
  'REJECTED' = 'REJECTED'
}
export enum StatusVerifyOutbreakEnum {
  'VERIFIED' = 'VERIFIED',
  'UN_VERIFIED' = 'UN_VERIFIED'
}

export enum StatusOutbreakEnum {
  'PENDING' = 'PENDING',
  'IN_PROGRESS' = 'IN_PROGRESS',
  'COMPLETED' = 'COMPLETED'
}
export enum EnumOutbreakEntityType {
  'FeatureCollection' = 'FeatureCollection',
  'Feature' = 'Feature'
}
export enum TypeFilterDashboardEnum {
  'ONE_WEEK' = 'ONE_WEEK',
  'TWO_WEEK' = 'TWO_WEEK',
  'SELECT_WEEK' = 'SELECT_WEEK',
  'ONE_MONTH' = 'ONE_MONTH',
  'SELECT_MONTH' = 'SELECT_MONTH',
  'FROM_BEGIN_YEAR' = 'FROM_BEGIN_YEAR'
}
export enum EnumFeatureDtoType {
  'FeatureCollection' = 'FeatureCollection',
  'Feature' = 'Feature'
}
export enum EnumNormalCurveDtoCurveType {
  'DengueCase' = 'DengueCase',
  'InfectionVector' = 'InfectionVector'
}
export enum EnumNormalCurvePagingInputDtoCurveType {
  'DengueCase' = 'DengueCase',
  'InfectionVector' = 'InfectionVector'
}
export enum EnumNormalCurvePageOutputDtoCurveSource {
  'CREATE' = 'CREATE',
  'API' = 'API'
}
export enum GenderEnum {
  'MALE' = 'MALE',
  'FEMALE' = 'FEMALE',
  'OTHER' = 'OTHER'
}
export enum EnumLarvaeSurveyHouseholdDetailDtoType {
  'FeatureCollection' = 'FeatureCollection',
  'Feature' = 'Feature'
}
export enum EnumReportOutbreakDetailDtoLevel {
  'COUNTRY' = 'COUNTRY',
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum EnumReportOutbreakSummaryDtoLevel {
  'COUNTRY' = 'COUNTRY',
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum EnumReportCaseDetailDtoType {
  'FeatureCollection' = 'FeatureCollection',
  'Feature' = 'Feature'
}
export enum EnumReportCaseDetailDtoLevel {
  'COUNTRY' = 'COUNTRY',
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum EnumReportCaseSummaryDtoLevel {
  'COUNTRY' = 'COUNTRY',
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum EnumDengueCaseVerifyInfoDtoStatus {
  'VERIFIED' = 'VERIFIED',
  'NOT_VERIFIED' = 'NOT_VERIFIED'
}
export enum EnumDetailedCaseDtoCaseType {
  'CONFIRMED' = 'CONFIRMED',
  'SEVERE' = 'SEVERE'
}
export enum EnumDetailedCaseDtoStatus {
  'VERIFIED' = 'VERIFIED',
  'NOT_VERIFIED' = 'NOT_VERIFIED'
}
export enum SampleResultEnum {
  'NEGATIVE' = 'NEGATIVE',
  'POSITIVE' = 'POSITIVE',
  'INDETERMINATE' = 'INDETERMINATE'
}
export enum EnumDetailCasePagingInputDtoCaseType {
  'CONFIRMED' = 'CONFIRMED',
  'SEVERE' = 'SEVERE'
}
export enum EnumDetailCasePageViewDtoStatus {
  'VERIFIED' = 'VERIFIED',
  'NOT_VERIFIED' = 'NOT_VERIFIED'
}
export enum MediaActivityReportModeEnum {
  'SPEAKER' = 'SPEAKER',
  'DIRECT' = 'DIRECT'
}

export enum MediaActivityReportTypeEnum {
  'EDENGUE' = 'EDENGUE',
  'OTHER' = 'OTHER'
}

export enum DictionaryTypeEnum {
  'JOB' = 'JOB',
  'ETHNIC' = 'ETHNIC',
  'HOSPITAL_ADMISSION_DIAGNOSIS' = 'HOSPITAL_ADMISSION_DIAGNOSIS',
  'HOSPITAL_DISCHARGE_DIAGNOSIS' = 'HOSPITAL_DISCHARGE_DIAGNOSIS',
  'DETAIL_CASE_CURRENT_STATUS' = 'DETAIL_CASE_CURRENT_STATUS',
  'DIAGNOSIS_CATEGORY' = 'DIAGNOSIS_CATEGORY',
  'DETAIL_CASE_VACCINE_TYPE' = 'DETAIL_CASE_VACCINE_TYPE'
}
export enum EnumCoordinateReferenceSystemType {
  'NAME' = 'NAME',
  'LINK' = 'LINK'
}
export enum EnumGeometryType {
  'GEOMETRY_COLLECTION' = 'GEOMETRY_COLLECTION',
  'LINE_STRING' = 'LINE_STRING',
  'MULTI_LINE_STRING' = 'MULTI_LINE_STRING',
  'MULTI_POINT' = 'MULTI_POINT',
  'MULTI_POLYGON' = 'MULTI_POLYGON',
  'POINT' = 'POINT',
  'POLYGON' = 'POLYGON'
}
export enum LarvaeCampaignChemicalSprayingEnum {
  'YES' = 'YES',
  'NO' = 'NO'
}

export enum LevelReportLarvaeCampaignEnum {
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum EnumReportLarvaeCampaignDetailDtoType {
  'FeatureCollection' = 'FeatureCollection',
  'Feature' = 'Feature'
}
export enum LarvaeCampaignTemplateModeEnum {
  'CD1' = 'CD1',
  'CD2' = 'CD2',
  'CD3' = 'CD3'
}
export enum EnumReportLarvaeCampaignPagedInputDtoLevel {
  'COUNTRY' = 'COUNTRY',
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum EnumReportVectorDetailDtoType {
  'FeatureCollection' = 'FeatureCollection',
  'Feature' = 'Feature'
}
export enum EnumFolderDocumentViewDtoType {
  'REPORT' = 'REPORT',
  'COMMON' = 'COMMON',
  'PRIVATE' = 'PRIVATE'
}
export enum EnumFileManageSearchInputDtoFileType {
  'REPORT' = 'REPORT',
  'COMMON' = 'COMMON',
  'PRIVATE' = 'PRIVATE'
}
export enum EnumFolderDtoType {
  'REPORT' = 'REPORT',
  'COMMON' = 'COMMON',
  'PRIVATE' = 'PRIVATE'
}
export enum EnumReportOutbreakSummaryImportOutputDtoLevel {
  'COUNTRY' = 'COUNTRY',
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum EnumReportLargeScaleDetailDtoType {
  'FeatureCollection' = 'FeatureCollection',
  'Feature' = 'Feature'
}
export enum EnumReportLargeScaleDetailDtoLevel {
  'COUNTRY' = 'COUNTRY',
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum EnumReportLargeScaleSummaryDtoLevel {
  'COUNTRY' = 'COUNTRY',
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum EnumReportCaseSummaryImportOutputDtoLevel {
  'COUNTRY' = 'COUNTRY',
  'PROVINCE' = 'PROVINCE',
  'DISTRICT' = 'DISTRICT',
  'COMMUNE' = 'COMMUNE'
}
export enum EnumDetailedCaseImportDtoStatus {
  'VERIFIED' = 'VERIFIED',
  'NOT_VERIFIED' = 'NOT_VERIFIED'
}
export enum EnumRiskAssessmentDetailDtoRiskLevel {
  'LOW' = 'LOW',
  'MEDIUM' = 'MEDIUM',
  'HIGH' = 'HIGH',
  'CRITICAL' = 'CRITICAL'
}
export enum EnumRiskAssessmentQuestionViewDtoQuestionType {
  'SINGLE_CHOICE' = 'SINGLE_CHOICE',
  'TEXT' = 'TEXT',
  'NUMBER' = 'NUMBER',
  'BOOLEAN' = 'BOOLEAN'
}
export enum EnumPostBySlugDtoApprovalStatus {
  'PENDING' = 'PENDING',
  'APPROVED' = 'APPROVED',
  'REJECTED' = 'REJECTED'
}
export enum EnumDetailCaseViewDtoCaseType {
  'CONFIRMED' = 'CONFIRMED',
  'SEVERE' = 'SEVERE'
}
export enum EnumDetailCaseViewDtoStatus {
  'VERIFIED' = 'VERIFIED',
  'NOT_VERIFIED' = 'NOT_VERIFIED'
}
export enum EnumAppBootstrapDtoTheme {
  'LIGHT' = 'LIGHT',
  'DARK' = 'DARK'
}
