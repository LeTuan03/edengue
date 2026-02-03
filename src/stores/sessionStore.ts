import {action, computed, makeObservable, observable} from 'mobx';
import {AppBootstrapDto} from "@ord-core/service-proxies/session/dto";

class SessionStore {
    appSession: AppBootstrapDto = new AppBootstrapDto();

    constructor() {
        makeObservable(this, {
            appSession: observable,
            isLogined: computed,
            user: computed,
            permissions: computed,
            userId: computed,
            setSession: action,
        })
    }

    get isLogined() {
        return this.appSession.isLogined;
    }

    get user() {
        return this.appSession.user;
    }

    get permissions() {
        return this.appSession?.user?.listPermission || [];
    }

    get userId() {
        return this.appSession?.user?.id || null;
    }

    setSession(session: AppBootstrapDto) {
        if (session?.user) {
            session.permissionGranted = {};
            if (session?.user?.listPermission) {
                session.user.listPermission.forEach(namePermission => {
                    session.permissionGranted[namePermission] = true;
                });
            }
        }
        this.appSession = session;
    }
}

export default SessionStore;
