import React from 'react';
import {Navigate} from 'react-router-dom';

import {useStore} from "@ord-store/index";
import {checkPermissionUser} from "@ord-core/utils/auth.utils";
import {observer} from "mobx-react-lite";

interface IProtectedRouteProp {
    children: any,
    permission?: string
}

const ProtectedRoute = (prop: IProtectedRouteProp) => {
    const {sessionStore} = useStore();
    if (sessionStore.appSession?.isLogined !== true) {
        // return <Navigate to="/auth/login"/>;
        return <Navigate to="/landing-page"/>;
    }
    return checkPermissionUser(sessionStore.appSession, prop.permission) ? prop.children :
        <Navigate to="/not-permission"/>;
}

export default observer(ProtectedRoute);
