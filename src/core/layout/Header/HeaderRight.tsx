import {observer} from "mobx-react-lite";
import SwitchLangue from "@ord-core/layout/Header/SwitchLangue";
import UserTopBar from "@ord-core/layout/Header/UserTopBar";
import React from "react";
import {Space} from "antd";
import './HeaderRight.scss';
import Notifications from "./Notifications";

const HeaderRight = () => {
    return (
        <div className={"header-right"}>
            <Space wrap className={'items-center justify-items-end'}>
                {/* <HeaderSupport/> */}
                {/* <SwitchShop/> */}
                <SwitchLangue/>
                <Notifications/>
                <UserTopBar/>
            </Space>
        </div>
    )
}
export default observer(HeaderRight);
