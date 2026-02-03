import axios from 'axios';
import JwtUtils from "@ord-core/utils/jwt.utils";
import AuthApiService from "@ord-core/service-proxies/auth/authApiService";
import paths from "@ord-core/config/paths";
import {LangUtil} from "@ord-core/language/lang.utils";
import {AxiosBaseHttpApi} from "@ord-core/service-proxies/axios.base";
import CurrentShopUtil from "@ord-core/utils/currentShop.util";
import UiUtils from "@ord-core/utils/ui.utils";
import HttpInterceptorService from "@ord-core/service-proxies/httpInterceptorService";
import _ from "lodash";

let isRefreshing = false;
let refreshSubscribers: any[] = [];

const baseHttpApi = AxiosBaseHttpApi;

baseHttpApi.interceptors.request.use(
    function (config) {
        if (config.url) {
            config.headers = {
                ...config.headers,
                'x-client-id': 'reactjs-app'
            };
        }
        const token = window.localStorage.getItem('auth-token');
        if (!!token) {
            // @ts-ignore
            config.headers.common['Authorization'] = 'Bearer ' + token;
        }
        // @ts-ignore
        config.headers.common['Accept-Language'] = LangUtil.getLang();
        // @ts-ignore
        config.headers.common['x-web-app'] = "true";

        const shopIdHeader = CurrentShopUtil.getShop();
        if (shopIdHeader) {
            // @ts-ignore
            config.headers.common['x-shop-current'] = shopIdHeader;
        }
        // Check if method is POST and transform undefined fields to null
        // if (config.method === 'post' && config.data && typeof config.data === 'object') {
        //     config.data = Object.fromEntries(
        //         Object.entries(config.data).map(([key, value]) => [key, value === undefined ? null : value])
        //     );
        //     config.data = _.omit(config.data, ['filters', 'sorting']);
        // }
        return config;
    },
    function (error) {
        return Promise.reject(error);
    }
);

baseHttpApi.interceptors.response.use(
    response => {
        // handler reload sysnc
        const request = response.request;
        const responseURL = request.responseURL;
        HttpInterceptorService.handleSyncDataDexieDb(responseURL);
        return response;
    },
    error => {
        const {config, response: {status}} = error;
        const originalRequest = config;
        // Kiểm tra mã lỗi có phải là 401 hoặc 403 hay không
        if (status === 401 && !!JwtUtils.getRefreshToken()) {
            if (!isRefreshing) {
                isRefreshing = true;
                AuthApiService.refreshToken().then((result) => {
                    if (result.isSuccessful) {
                        const newToken = result.data?.accessToken || ''
                        JwtUtils.saveToken(newToken);
                        JwtUtils.saveRefreshToken(result.data?.refreshToken || '');
                        isRefreshing = false;
                        onRefreshed(newToken);
                    } else {
                        window.location.href = paths.login;
                    }
                });
            }
            return new Promise((resolve, reject) => {
                subscribeTokenRefresh((token: string) => {
                    // replace the expired token and retry
                    originalRequest.headers['Authorization'] = 'Bearer ' + token;
                    resolve(axios(originalRequest));
                });
            });
        }

        if (status === 403) {
            const {response: {data}} = error;
            if (data?.error?.code) {
                UiUtils.showError('errorApi.' + data?.error?.code);
            }
        }

        // Nếu không, trả lỗi về điểm cuối đã gọi api
        return Promise.reject(error);
    }
);
const subscribeTokenRefresh = (cb: any) => {
    refreshSubscribers.push(cb);
}

const onRefreshed = (token: any) => {
    refreshSubscribers.forEach(cb => cb(token));
};

export default baseHttpApi;
