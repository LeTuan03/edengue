import React, { Suspense, useEffect, useState } from 'react';
import './App.scss';
import { ConfigProvider, Spin, theme } from "antd";
import { AntDesignConfig } from "@ord-core/theme/ant-design.config.token";

import { AppBootstrapDto } from "@ord-core/service-proxies/session/dto";
import { RouterProvider } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { useStore } from "@ord-store/index";
import vi_VN from 'antd/locale/vi_VN';
import { ROOT_ROUTER } from "./Router/router.config";
import { LangUtil } from "@ord-core/language/lang.utils";
import Loader from "@ord-components/loader";
import { useTranslation } from "react-i18next";
import { observer } from "mobx-react-lite";
import { PdfPrintWindow } from "@ord-components/common/PdfPrintWindow";
import { EnumUserSettingDtoThem } from "@api/my-shop/index.defs";

declare let ord: any;

interface IAppProp {
    boostrapResultDto: AppBootstrapDto;
}

const App = (props: IAppProp) => {
    const { sessionStore, uiStore} = useStore();
    sessionStore!.setSession(props.boostrapResultDto);
    const [antLocale, setAntLocale] = useState(vi_VN);
    const { t } = useTranslation(['menu', 'permission', 'common', 'error-api']);

    useEffect(() => {

        ord.event.on('event@ord.ui.setBusy', () => {
            uiStore.setBusy();
        });
        ord.event.on('event@ord.ui.clearBusy', () => {
            uiStore.clearBusy();
        });

        const handleLanguageChange = () => {
            setAntLocale(LangUtil.getAntLocale()); // cập nhật Ant locale
        };

        window.addEventListener("language-changed", handleLanguageChange);
        return () => {
            window.removeEventListener("language-changed", handleLanguageChange);
        };
    }, []);

    const currentPath = window.location.pathname;
    const excludedPaths = ['/landing-page']; // Các đường dẫn không áp dụng theme dark

    if (
        excludedPaths.includes(currentPath) ||
        props.boostrapResultDto.theme === EnumUserSettingDtoThem.LIGHT
    ) {
        AntDesignConfig.algorithm = theme.defaultAlgorithm;
        document.documentElement.setAttribute('data-theme', 'light');
    } else if (props.boostrapResultDto.theme === EnumUserSettingDtoThem.DARK) {
        AntDesignConfig.algorithm = theme.darkAlgorithm;
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    return (
        <>
            <ConfigProvider theme={AntDesignConfig} locale={antLocale}>
                <Suspense fallback={<Spin fullscreen={true}></Spin>}>
                    <RouterProvider router={ROOT_ROUTER} fallbackElement={<Spin fullscreen={true}></Spin>} />
                </Suspense>
                <ToastContainer />
                <Loader />
                <PdfPrintWindow />
            </ConfigProvider>

        </>
    );
};


export default observer(App);
