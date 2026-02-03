export interface CommonResultExtendDto {
    code?: string | null;
    message?: string | null;
    data?: any | null;
}

export interface ValidateInputDto {
    propertyName?: string | null;
    errorMessage?: string | null;
    errorCode?: string | null;
}

export interface CommonResultDto<T> {
    isSuccessful?: boolean;
    errorDetail?: CommonResultExtendDto;
    notification?: CommonResultExtendDto;
    errors?: ValidateInputDto[] | null;
    data?: T;
    errorTranslate?: string;
    errorMessage?: string;
}

export interface PagedResultDto<T> {
    items?: T[] | null;
    totalCount?: number | string | null;
}

export interface ComboOptionDto {
    value?: any | null;
    displayName?: string | null;
    data?: any | undefined;
}

export interface PagedRequestDto {
    maxResultCount?: number;
    skipCount?: number;
    sorting?: string | null;
    filter?: string | null;
    isActived?: boolean | null;
    export?: OrdExportPaged;
}

export interface OrdExportPaged {
    title?: string;
    columnNames?: string[];
}
