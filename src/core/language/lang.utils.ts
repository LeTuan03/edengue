import vi_VN from 'antd/locale/vi_VN';
import enUS from 'antd/locale/en_US';
import dayjs from "dayjs";

import 'dayjs/locale/vi';
import i18next from "i18next";
import { Locale } from 'date-fns';
import type { Locale as AntdLocale } from 'antd/es/locale';

export namespace LangUtil {
    export const getLang = () => {
        if (window.localStorage.getItem('Accept-Language')) {
            return window.localStorage.getItem('Accept-Language') || 'vn';
        }
        window.localStorage.setItem('Accept-Language', 'vn');
        return 'vn';
    }
    export const setLang = (langKey: string) => {
        return window.localStorage.setItem('Accept-Language', langKey);
    }
    export const getAntLocale = (): AntdLocale => {
        const key = getLang();
        if (key === 'vn') {
            dayjs.locale('vi');
            return vi_VN;
        }
        dayjs.locale('en');
        return enUS;
    };
    export const setLangAndApply = (langKey: string) => {
    localStorage.setItem("Accept-Language", langKey);
    localStorage.setItem("LangOverride", "true");
    i18next.changeLanguage(langKey);
    dayjs.locale(langKey === 'en' ? 'en' : 'vi');
    window.dispatchEvent(new Event("language-changed"));
};
}
export namespace l {
    export const trans = (keyPrefixNs: string, prm?: any) => {
        const [ns, ...rest] = keyPrefixNs.split('.');
        return i18next.t(rest.join('.'), { ...prm, ns: ns }) as string;
    }
    export const transCommon = (key: string, prm?: any) => {
        return i18next.t(key, { ...prm, ns: 'common' }) as string;
    }
}


export class LWithNs {
    private readonly _ns: string;

    constructor(ns: string) {
        this._ns = ns;
    }

    l(key: string, prm?: any) {
        return i18next.t(key, { ...prm, ns: this._ns || 'common' }) as string;
    }
}
