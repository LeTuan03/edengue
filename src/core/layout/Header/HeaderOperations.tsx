import {observer} from "mobx-react-lite";
import React from "react";
import {Button, Flex} from "antd";
import './HeaderOperations.scss';
import {t} from "i18next";
import {useNavigate} from "react-router-dom";
import { IconlyLight } from "@ord-components/icon/IconlyLight";

const HeaderOperations = () => {
    const navigate = useNavigate();
    return (
        <div className="header-operations hidden ord-md:block">
            <Flex gap="large">
                <Button className="btn-gray hover:shadow-xl"
                        onClick={() => window.open("https://www.ultraviewer.net/vi/download.html", "_blank")}
                        icon={<IconlyLight width={24} type={'header-download.svg'}/>}>
                    {t('Tải TeamViewer')}
                </Button>
                <Button className="btn-gray hover:shadow-xl"
                        onClick={() => navigate("/")}
                        icon={<IconlyLight width={24} type={'header-huongdan.svg'}/>}>
                    {t('Hướng dẫn sử dụng')}
                </Button>
            </Flex>
        </div>
    )
}
export default observer(HeaderOperations);
