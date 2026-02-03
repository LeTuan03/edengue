import {
    axios,
    basePath,
    CancelMoveStockDto,
    CommonResultDtoOfImportStockTicketDto,
    CommonResultDtoOfNullableOfInt64,
    DeleteMoveStockDto,
    getConfigs,
    ImportStockTicketDto,
    IRequestConfig,
    IRequestOptions,
    PagedResultDtoOfStockMovePagedOutputDto,
    StockMovePagedCountDto,
    StockMovePagedRequestDto
} from './index.defs';
import {MoveStockReadonlyApiCustom} from "@pages/StockManagement/ApiResource/MoveStockReadonlyApiCustom";

export class ImportStockService {
    /** Generate by swagger-axios-codegen */
    // @ts-nocheck
    /* eslint-disable */

    /**
     *
     */
    static createOrUpdateMove(
        params: {
            /** requestBody */
            body?: ImportStockTicketDto;
        } = {} as any,
        options: IRequestOptions = {}
    ): Promise<CommonResultDtoOfImportStockTicketDto> {
        return new Promise((resolve, reject) => {
            let url = basePath + '/api/pos/import-stock/create-or-update-move';

            const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

            let data = params.body;

            configs.data = data;

            axios(configs, resolve, reject);
        });
    }

    /**
     *
     */
    static cancelMove(
        params: {
            /** requestBody */
            body?: CancelMoveStockDto;
        } = {} as any,
        options: IRequestOptions = {}
    ): Promise<CommonResultDtoOfNullableOfInt64> {
        return new Promise((resolve, reject) => {
            let url = basePath + '/api/pos/import-stock/cancel-move';

            const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

            let data = params.body;

            configs.data = data;

            axios(configs, resolve, reject);
        });
    }

    /**
     *
     */
    static deleteMove(
        params: {
            /** requestBody */
            body?: DeleteMoveStockDto;
        } = {} as any,
        options: IRequestOptions = {}
    ): Promise<CommonResultDtoOfNullableOfInt64> {
        return new Promise((resolve, reject) => {
            let url = basePath + '/api/pos/import-stock/delete-move';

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
            body?: StockMovePagedRequestDto;
        } = {} as any,
        options: IRequestOptions = {}
    ): Promise<PagedResultDtoOfStockMovePagedOutputDto> {
        return new Promise((resolve, reject) => {
            let url = basePath + '/api/pos/import-stock/get-paged';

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
            body?: StockMovePagedRequestDto;
        } = {} as any,
        options: IRequestOptions = {}
    ): Promise<StockMovePagedCountDto[]> {
        return new Promise((resolve, reject) => {
            let url = basePath + '/api/pos/import-stock/get-count';

            const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

            let data = params.body;

            configs.data = data;

            axios(configs, resolve, reject);
        });
    }

    /**
     *
     */
    static getById(
        params: {
            /**  */
            idHash?: string;
        } = {} as any,
        options: IRequestOptions = {}
    ): Promise<ImportStockTicketDto> {
        // @ts-ignore
        return MoveStockReadonlyApiCustom.getById({
            publishViewId: params.idHash || ''
        });
    }
}
