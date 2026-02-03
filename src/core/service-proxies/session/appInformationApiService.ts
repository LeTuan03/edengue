import baseHttpApi from "@ord-core/service-proxies/httpService";
import { AppBootstrapDto } from "@ord-core/service-proxies/session/dto";
import { TOKEN_KEY } from "@ord-core/utils/jwt.utils";
import i18next from "i18next";
class AppInformationApiService {
    public async getBoostrap(): Promise<AppBootstrapDto> {
        try {
            const result = await baseHttpApi.get('/api/auth-plugin/information/get-boostrap');
            const data = result.data as AppBootstrapDto;

            const rawLang = data?.user?.language;
            let langFromBE = rawLang === "VI" ? "vn" : rawLang === "EN" ? "en" : null;

            const langOverride = localStorage.getItem("LangOverride") === "true";
            const currentLang = localStorage.getItem("Accept-Language");

            if (!langOverride) {
                langFromBE = langFromBE || currentLang || "vn";
                localStorage.setItem("Accept-Language", langFromBE);
                i18next.changeLanguage(langFromBE);
            } else {
                i18next.changeLanguage(currentLang || "vn");
            }

            return data;
        } catch (error) {
            window.localStorage.removeItem(TOKEN_KEY);
            return {
                isLogined: false,
            } as AppBootstrapDto;
        }
    }
}


export default new AppInformationApiService();
