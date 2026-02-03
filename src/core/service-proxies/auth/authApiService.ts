import {JwtDto, LoginBody} from "@ord-core/service-proxies/auth/dto";
import {CommonResultDto} from "@ord-core/service-proxies/dto";
import JwtUtils from "@ord-core/utils/jwt.utils";
import qs from 'qs';
import {AxiosBaseHttpApi} from "@ord-core/service-proxies/axios.base";

class AuthApiService {
    public async login(body: LoginBody) {
        let data = qs.stringify({
            UserName: body.UserName,
            Password: body.Password,
            TenantCode: body?.TenantCode
        });
        const httpApi = AxiosBaseHttpApi;
        let config = {
            method: 'post',
            maxBodyLength: Infinity,
            url: 'api/auth-plugin/auth/login',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'X-Requested-With': 'XMLHttpRequest'
            },
            data: data
        };
        const result = await httpApi.request(config);
        return result.data as CommonResultDto<JwtDto>;
    }

    public async refreshToken() {
        let data = qs.stringify({
            AccessToken: JwtUtils.getToken(),
            RefreshToken: JwtUtils.getRefreshToken(),
        });
        const httpApi = AxiosBaseHttpApi;
        let config = {
            method: 'post',
            maxBodyLength: Infinity,
            url: 'api/auth-plugin/auth/refresh-token',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'X-Requested-With': 'XMLHttpRequest',
            },
            data: data
        };
        const result = await httpApi.request(config);
        return result.data as CommonResultDto<JwtDto>;
    }
}

export default new AuthApiService();
