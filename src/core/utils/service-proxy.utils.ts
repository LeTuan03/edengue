import {CommonResultDto} from "@ord-core/service-proxies/dto";
import uiUtils from "@ord-core/utils/ui.utils";
import {l} from "@ord-core/language/lang.utils";
import {CommonResultDtoBoolean} from "@api/my-shop/index.defs";

export interface CommonResultApi extends CommonResultDtoBoolean {
    isSuccessful?: boolean;
    data?: any;
    code?: string;
    notifyMessage?: string;
    errorMessage?: string;
    errorData?: object;

}

class ServiceProxyUtils {
    notifyErrorCommonResultApi(dataResult: CommonResultApi, ns = 'common', extendData: any = null) {
        if (dataResult.isSuccessful) {
            return;
        }
        if (!!dataResult?.errorTranslate) {
            uiUtils.showError(dataResult.errorTranslate);
            return;
        }
        if (!dataResult.isSuccessful && dataResult.errorMessage) {
            const data = dataResult.errorData || {};
            uiUtils.showError(l.trans('error-api.' + ns + '.' + dataResult.errorMessage, {
                ...data,
                ...extendData
            }));
            return;
        }
    }

    notifyErrorResultApi(dataResult: CommonResultDto<any>, ns = 'common', extendData: any = null) {
        if (dataResult.isSuccessful) {
            return;
        }
        if (!!dataResult?.errorTranslate) {
            uiUtils.showError(dataResult.errorTranslate);
            return;
        }
        if (dataResult.errorDetail && dataResult.errorDetail.code) {
            uiUtils.showError(l.trans(ns + '.' + dataResult.errorDetail.code, {
                ...dataResult?.errorDetail?.data,
                ...extendData
            }));
            return;
        }

        if (dataResult.errorDetail && dataResult.errorDetail.message) {
            uiUtils.showError(l.trans(ns + '.' + dataResult.errorDetail.message, {
                ...dataResult?.errorDetail?.data,
                ...extendData
            }));
            return;
        }

        if (dataResult.errors && dataResult.errors.length > 0 && dataResult.errors[0].errorMessage) {
            uiUtils.showError(l.trans(ns + '.' + dataResult.errors[0].errorMessage, {
                ...dataResult.errors[0],
                ...extendData
            }));
            return;
        }
    }
}

export default new ServiceProxyUtils();
